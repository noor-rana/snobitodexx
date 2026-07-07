"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet, ChevronDown, LogOut, Copy, Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn, shortenAddress } from "@/lib/utils";

interface WalletOption {
  id: string;
  name: string;
  icon: string;
  description: string;
}

const walletOptions: WalletOption[] = [
  { id: "metamask", name: "MetaMask", icon: "🦊", description: "Popular browser extension wallet" },
  { id: "walletconnect", name: "WalletConnect", icon: "🔗", description: "Connect via mobile wallet" },
  { id: "coinbase", name: "Coinbase Wallet", icon: "🔵", description: "Coinbase self-custody wallet" },
  { id: "trust", name: "Trust Wallet", icon: "🟣", description: "Mobile-first crypto wallet" },
];

export function ConnectWallet() {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [copied, setCopied] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const handleConnect = (walletId: string) => {
    // Simulate wallet connection
    const mockAddress = "0x" + Array.from({ length: 40 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join("");
    setWalletAddress(mockAddress);
    setIsConnected(true);
    setIsOpen(false);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress("");
    setShowMenu(false);
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isConnected && walletAddress) {
    return (
      <div className="relative">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowMenu(!showMenu)}
          className="gap-2 border-green-500/30 text-green-600 dark:text-green-400 hover:bg-green-500/10"
        >
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          {shortenAddress(walletAddress)}
          <ChevronDown className="h-3 w-3" />
        </Button>

        <AnimatePresence>
          {showMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 top-full mt-2 w-56 glass-card p-2 z-50"
            >
              <div className="px-3 py-2 text-sm text-muted-foreground border-b border-border mb-1">
                Connected Wallet
              </div>
              <button
                onClick={handleCopyAddress}
                className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-accent text-sm transition-colors"
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy Address"}
              </button>
              <a
                href={`https://bscscan.com/address/${walletAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-accent text-sm transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                View on Explorer
              </a>
              <div className="border-t border-border my-1" />
              <button
                onClick={handleDisconnect}
                className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-destructive/10 text-destructive text-sm transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Disconnect
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <>
      <Button
        variant="gradient"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="gap-2"
      >
        <Wallet className="h-4 w-4" />
        Connect Wallet
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Connect Wallet</DialogTitle>
            <DialogDescription>
              Choose your preferred wallet to start trading
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 pt-2">
            {walletOptions.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => handleConnect(wallet.id)}
                className={cn(
                  "flex items-center gap-4 w-full p-4 rounded-xl border border-border",
                  "hover:bg-accent hover:border-primary/30 transition-all duration-200",
                  "group"
                )}
              >
                <span className="text-3xl">{wallet.icon}</span>
                <div className="text-left flex-1">
                  <div className="font-semibold group-hover:text-primary transition-colors">
                    {wallet.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {wallet.description}
                  </div>
                </div>
                <ChevronDown className="h-4 w-4 -rotate-90 text-muted-foreground" />
              </button>
            ))}
          </div>
          <p className="text-xs text-center text-muted-foreground pt-2">
            By connecting, you agree to our Terms of Service
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
