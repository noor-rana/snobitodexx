"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownUp,
  Settings,
  ChevronDown,
  Wallet,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/shared/glass-card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { POPULAR_TOKENS } from "@/lib/constants";
import { cn, formatPrice } from "@/lib/utils";
import type { Token } from "@/lib/types";

export default function SwapPage() {
  const [fromToken, setFromToken] = useState<Token>(POPULAR_TOKENS[1]); // USDT
  const [toToken, setToToken] = useState<Token>(POPULAR_TOKENS[0]); // ETH
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [slippage, setSlippage] = useState(0.5);
  const [showSettings, setShowSettings] = useState(false);
  const [showTokenSelect, setShowTokenSelect] = useState<"from" | "to" | null>(null);
  const [isExpertMode, setIsExpertMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSwapTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  const filteredTokens = POPULAR_TOKENS.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const slippageOptions = [0.1, 0.5, 1.0];

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard padding="lg">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl font-bold">Swap</h1>
              <div className="flex items-center gap-2">
                <Dialog open={showSettings} onOpenChange={setShowSettings}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-xl">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Swap Settings</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 pt-4">
                      <div>
                        <label className="text-sm font-medium mb-3 block">Slippage Tolerance</label>
                        <div className="flex gap-2 mb-3">
                          {slippageOptions.map((opt) => (
                            <Button
                              key={opt}
                              variant={slippage === opt ? "default" : "outline"}
                              size="sm"
                              onClick={() => setSlippage(opt)}
                              className="flex-1"
                            >
                              {opt}%
                            </Button>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <Slider
                            value={[slippage]}
                            onValueChange={([v]) => setSlippage(v)}
                            min={0.1}
                            max={5}
                            step={0.1}
                          />
                          <span className="text-sm font-mono w-12 text-right">{slippage}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">Expert Mode</div>
                          <div className="text-xs text-muted-foreground">Bypass confirmation prompts</div>
                        </div>
                        <Switch checked={isExpertMode} onCheckedChange={setIsExpertMode} />
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* From Token */}
            <div className="glass rounded-2xl p-4 mb-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">You Pay</span>
                <span className="text-xs text-muted-foreground">Balance: 1,245.67</span>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  placeholder="0.0"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  className="text-2xl font-bold border-0 p-0 h-auto focus-visible:ring-0 bg-transparent"
                />
                <Dialog open={showTokenSelect === "from"} onOpenChange={(open) => setShowTokenSelect(open ? "from" : null)}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2 rounded-xl shrink-0">
                      <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
                        {fromToken.symbol.slice(0, 2)}
                      </div>
                      {fromToken.symbol}
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Select Token</DialogTitle>
                    </DialogHeader>
                    <div className="pt-4">
                      <Input
                        placeholder="Search by name or address"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="mb-4"
                      />
                      <div className="space-y-1 max-h-60 overflow-y-auto">
                        {filteredTokens.map((token) => (
                          <button
                            key={token.address}
                            onClick={() => {
                              setFromToken(token);
                              setShowTokenSelect(null);
                            }}
                            className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-accent transition-colors"
                          >
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
                              {token.symbol.slice(0, 2)}
                            </div>
                            <div className="text-left">
                              <div className="text-sm font-medium">{token.symbol}</div>
                              <div className="text-xs text-muted-foreground">{token.name}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-3 relative z-10">
              <Button
                variant="outline"
                size="icon"
                onClick={handleSwapTokens}
                className="rounded-full h-10 w-10 border-2 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <ArrowDownUp className="h-4 w-4" />
              </Button>
            </div>

            {/* To Token */}
            <div className="glass rounded-2xl p-4 mb-4 mt-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">You Receive</span>
                <span className="text-xs text-muted-foreground">Balance: 2.45</span>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  placeholder="0.0"
                  value={toAmount}
                  onChange={(e) => setToAmount(e.target.value)}
                  className="text-2xl font-bold border-0 p-0 h-auto focus-visible:ring-0 bg-transparent"
                />
                <Dialog open={showTokenSelect === "to"} onOpenChange={(open) => setShowTokenSelect(open ? "to" : null)}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2 rounded-xl shrink-0">
                      <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
                        {toToken.symbol.slice(0, 2)}
                      </div>
                      {toToken.symbol}
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Select Token</DialogTitle>
                    </DialogHeader>
                    <div className="pt-4">
                      <Input
                        placeholder="Search by name or address"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="mb-4"
                      />
                      <div className="space-y-1 max-h-60 overflow-y-auto">
                        {filteredTokens.map((token) => (
                          <button
                            key={token.address}
                            onClick={() => {
                              setToToken(token);
                              setShowTokenSelect(null);
                            }}
                            className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-accent transition-colors"
                          >
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
                              {token.symbol.slice(0, 2)}
                            </div>
                            <div className="text-left">
                              <div className="text-sm font-medium">{token.symbol}</div>
                              <div className="text-xs text-muted-foreground">{token.name}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Swap Info */}
            <div className="space-y-2 mb-4 p-3 bg-accent/30 rounded-xl">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Rate</span>
                <span className="font-mono">
                  1 {fromToken.symbol} = 0.00052 {toToken.symbol}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Price Impact</span>
                <span className="font-mono text-yellow-500">0.05%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Min. Received</span>
                <span className="font-mono">0.00 {toToken.symbol}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Network Fee</span>
                <span className="font-mono">~$0.85</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Slippage</span>
                <span className="font-mono">{slippage}%</span>
              </div>
            </div>

            {/* Warning */}
            {parseFloat(fromAmount) > 1000 && (
              <div className="flex items-start gap-2 p-3 mb-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <AlertTriangle className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />
                <p className="text-xs text-yellow-600 dark:text-yellow-400">
                  Large trade detected. Price impact may be higher than expected.
                </p>
              </div>
            )}

            {/* Connect / Swap Button */}
            <Button variant="gradient" size="lg" className="w-full text-base gap-2">
              <Wallet className="h-4 w-4" />
              Connect Wallet to Swap
            </Button>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
