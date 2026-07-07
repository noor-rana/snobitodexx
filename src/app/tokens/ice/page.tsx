"use client";

import { motion } from "framer-motion";
import {
  ExternalLink, Twitter, MessageCircle, Globe, FileText, Copy, Check,
  TrendingUp, TrendingDown, Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { Badge } from "@/components/ui/badge";
import { PriceChart } from "@/components/charts/price-chart";
import { ICE_TOKEN } from "@/lib/constants";
import { formatCurrency, formatPrice, formatPercent, shortenAddress } from "@/lib/utils";
import { useState } from "react";

const iceData = {
  ...ICE_TOKEN,
  holders: 15420,
  totalSupply: "1,000,000,000",
  circulatingSupply: "500,000,000",
  fullyDilutedVal: 42700000,
  contractAddress: "0x0000000000000000000000000000000000000000",
  socials: {
    twitter: "https://twitter.com/icelandproject",
    telegram: "https://t.me/icelandproject",
    website: "https://icelandproject.io",
    docs: "https://docs.icelandproject.io",
  },
  description: "Iceland Project (ICE) is a next-generation DeFi token built on BNB Smart Chain, offering innovative staking mechanisms, cross-chain interoperability, and sustainable yield generation for the decentralized finance ecosystem.",
};

export default function IceTokenPage() {
  const [copied, setCopied] = useState(false);
  const isPositive = (iceData.priceChange24h ?? 0) >= 0;

  const handleCopy = () => {
    navigator.clipboard.writeText(iceData.contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Token Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold text-2xl shadow-2xl shadow-blue-500/20">
                ICE
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-3xl font-bold">Iceland Project</h1>
                  <Badge variant="premium" className="animate-pulse_glow">NEW</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="font-mono uppercase font-medium text-foreground">ICE</span>
                  <Users className="h-3 w-3" />
                  <span>15.4K holders</span>
                  <Badge variant="secondary" className="text-[10px]">BEP-20</Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a href={iceData.socials.twitter} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="rounded-xl"><Twitter className="h-4 w-4" /></Button>
              </a>
              <a href={iceData.socials.telegram} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="rounded-xl"><MessageCircle className="h-4 w-4" /></Button>
              </a>
              <a href={iceData.socials.website} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="rounded-xl"><Globe className="h-4 w-4" /></Button>
              </a>
              <a href={iceData.socials.docs} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="rounded-xl"><FileText className="h-4 w-4" /></Button>
              </a>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <PriceChart
                tokenId="ice"
                tokenName="Iceland Project (ICE)"
                currentPrice={iceData.price ?? 0.0427}
                priceChange={iceData.priceChange24h ?? 12.5}
              />
            </div>
            <div>
              <GlassCard padding="lg">
                <h3 className="font-bold text-lg mb-4">Swap ICE</h3>
                <div className="space-y-3">
                  <div className="glass rounded-2xl p-4">
                    <div className="text-xs text-muted-foreground mb-2">You Pay</div>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        placeholder="0.0"
                        className="text-2xl font-bold bg-transparent border-0 outline-none w-full"
                      />
                      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-accent shrink-0">
                        <div className="h-5 w-5 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white text-[8px] font-bold">B</div>
                        <span className="text-sm font-medium">BNB</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center -my-2 relative z-10">
                    <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center border-2 border-background">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-xs text-muted-foreground mb-2">You Receive</div>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        placeholder="0.0"
                        className="text-2xl font-bold bg-transparent border-0 outline-none w-full"
                      />
                      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-blue-500/30 shrink-0">
                        <div className="h-5 w-5 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-[8px] font-bold">I</div>
                        <span className="text-sm font-medium">ICE</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-accent/30 rounded-xl space-y-1 text-xs text-muted-foreground">
                    <div className="flex justify-between"><span>Price</span><span className="font-mono">1 BNB = 13,642.5 ICE</span></div>
                    <div className="flex justify-between"><span>Slippage</span><span className="font-mono">0.5%</span></div>
                  </div>
                  <Button variant="gradient" size="lg" className="w-full">
                    Buy ICE
                  </Button>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
            <GlassCard padding="md">
              <div className="text-xs text-muted-foreground mb-1">Price</div>
              <div className="text-lg font-bold font-mono">{formatPrice(iceData.price ?? 0.0427)}</div>
              <div className={`text-xs font-medium flex items-center gap-1 mt-0.5 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {formatPercent(iceData.priceChange24h ?? 12.5)}
              </div>
            </GlassCard>
            <GlassCard padding="md">
              <div className="text-xs text-muted-foreground mb-1">Market Cap</div>
              <div className="text-lg font-bold">{formatCurrency(iceData.marketCap ?? 42700000)}</div>
            </GlassCard>
            <GlassCard padding="md">
              <div className="text-xs text-muted-foreground mb-1">Liquidity</div>
              <div className="text-lg font-bold">{formatCurrency(iceData.liquidity ?? 3200000)}</div>
            </GlassCard>
            <GlassCard padding="md">
              <div className="text-xs text-muted-foreground mb-1">Holders</div>
              <div className="text-lg font-bold">15,420</div>
            </GlassCard>
            <GlassCard padding="md">
              <div className="text-xs text-muted-foreground mb-1">24h Volume</div>
              <div className="text-lg font-bold">{formatCurrency(iceData.volume24h ?? 12500000)}</div>
            </GlassCard>
            <GlassCard padding="md">
              <div className="text-xs text-muted-foreground mb-1">FDV</div>
              <div className="text-lg font-bold">{formatCurrency(iceData.fullyDilutedVal)}</div>
            </GlassCard>
          </div>

          {/* Token Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard padding="lg">
              <h3 className="font-semibold mb-4">Token Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Contract Address</span>
                  <button onClick={handleCopy} className="flex items-center gap-1 font-mono text-xs text-primary hover:underline">
                    {shortenAddress(iceData.contractAddress, 8)}
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  </button>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Supply</span>
                  <span className="font-mono">{iceData.totalSupply} ICE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Circulating Supply</span>
                  <span className="font-mono">{iceData.circulatingSupply} ICE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Chain</span>
                  <span className="font-medium">BNB Smart Chain (BEP-20)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Decimals</span>
                  <span className="font-mono">18</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard padding="lg">
              <h3 className="font-semibold mb-4">About {iceData.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{iceData.description}</p>
              <div className="flex items-center gap-2 mt-4">
                <a href={iceData.socials.twitter} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="gap-1"><Twitter className="h-3 w-3" /> Twitter</Button>
                </a>
                <a href={iceData.socials.telegram} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="gap-1"><MessageCircle className="h-3 w-3" /> Telegram</Button>
                </a>
                <a href={iceData.socials.website} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="gap-1"><Globe className="h-3 w-3" /> Website</Button>
                </a>
              </div>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
