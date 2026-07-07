"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, TrendingUp, TrendingDown, ExternalLink, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton, TokenRowSkeleton } from "@/components/shared/skeleton";
import { useCryptoPrices } from "@/hooks/use-crypto-prices";
import { formatPrice, formatPercent, formatCurrency } from "@/lib/utils";
import Image from "next/image";

const featuredTokens = [
  { id: "ice", name: "Iceland Project", symbol: "ICE", price: 0.0427, change24h: 12.5, mcap: 42700000, volume: 12500000, holders: 15420, badge: "NEW" },
];

export default function TokensPage() {
  const { tokens, loading } = useCryptoPrices();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"market_cap" | "volume" | "price_change">("market_cap");

  const filteredTokens = tokens.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === "market_cap") return b.market_cap - a.market_cap;
    if (sortBy === "volume") return b.total_volume - a.total_volume;
    return Math.abs(b.price_change_percentage_24h ?? 0) - Math.abs(a.price_change_percentage_24h ?? 0);
  });

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
              <Star className="h-5 w-5 text-yellow-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Token Explorer</h1>
              <p className="text-sm text-muted-foreground">Discover and explore tokens across all chains</p>
            </div>
          </div>

          {/* Featured ICE Card */}
          <Link href="/tokens/ice">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 border border-blue-500/20 hover:border-blue-500/40 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold text-lg shadow-xl">
                    ICE
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold">Iceland Project (ICE)</h3>
                      <Badge variant="premium" className="animate-pulse_glow">NEW</Badge>
                      <Badge variant="success">+12.5%</Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span>${formatCurrency(42700000)} MCap</span>
                      <span>${formatCurrency(12500000)} Vol</span>
                      <span>15.4K Holders</span>
                    </div>
                  </div>
                </div>
                <Button variant="gradient" size="sm" className="group">
                  View Token <ExternalLink className="h-3 w-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </div>
            </motion.div>
          </Link>

          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tokens..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              {(["market_cap", "volume", "price_change"] as const).map((s) => (
                <Button
                  key={s}
                  variant={sortBy === s ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy(s)}
                  className="capitalize whitespace-nowrap"
                >
                  {s.replace("_", " ")}
                </Button>
              ))}
            </div>
          </div>

          {/* Token List */}
          <GlassCard padding="none" className="overflow-hidden">
            <div className="overflow-x-auto scrollbar-hide">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50 text-xs text-muted-foreground">
                    <th className="text-left px-6 py-4 font-medium">#</th>
                    <th className="text-left px-6 py-4 font-medium">Token</th>
                    <th className="text-right px-6 py-4 font-medium">Price</th>
                    <th className="text-right px-6 py-4 font-medium">24h %</th>
                    <th className="text-right px-6 py-4 font-medium hidden sm:table-cell">Market Cap</th>
                    <th className="text-right px-6 py-4 font-medium hidden md:table-cell">Volume (24h)</th>
                    <th className="text-right px-6 py-4 font-medium hidden lg:table-cell">7d %</th>
                  </tr>
                </thead>
                <tbody>
                  {loading
                    ? Array.from({ length: 10 }).map((_, i) => (
                        <tr key={i} className="border-b border-border/30"><td colSpan={7}><TokenRowSkeleton /></td></tr>
                      ))
                    : filteredTokens.map((token, index) => {
                        const change24h = token.price_change_percentage_24h ?? 0;
                        const change7d = token.price_change_percentage_7d_in_currency ?? 0;
                        const isPositive24h = change24h >= 0;
                        const isPositive7d = change7d >= 0;

                        return (
                          <tr key={token.id} className="border-b border-border/30 hover:bg-accent/30 transition-colors cursor-pointer">
                            <td className="px-6 py-4 text-sm text-muted-foreground">{index + 1}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="h-9 w-9 rounded-full bg-muted overflow-hidden flex-shrink-0">
                                  {token.image && (
                                    <Image src={token.image} alt={token.name} width={36} height={36} className="h-full w-full object-cover" unoptimized />
                                  )}
                                </div>
                                <div>
                                  <div className="font-medium text-sm">{token.name}</div>
                                  <div className="text-xs text-muted-foreground uppercase">{token.symbol}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-right font-mono text-sm">{formatPrice(token.current_price)}</td>
                            <td className="px-6 py-4 text-right">
                              <span className={`inline-flex items-center gap-1 text-sm font-mono ${isPositive24h ? 'text-green-500' : 'text-red-500'}`}>
                                {isPositive24h ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                                {formatPercent(change24h)}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right text-sm font-mono hidden sm:table-cell">{formatCurrency(token.market_cap)}</td>
                            <td className="px-6 py-4 text-right text-sm text-muted-foreground hidden md:table-cell">{formatCurrency(token.total_volume)}</td>
                            <td className="px-6 py-4 text-right hidden lg:table-cell">
                              <span className={`text-sm font-mono ${isPositive7d ? 'text-green-500' : 'text-red-500'}`}>
                                {formatPercent(change7d)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
