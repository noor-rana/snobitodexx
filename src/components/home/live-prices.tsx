"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { Skeleton, TokenRowSkeleton } from "@/components/shared/skeleton";
import { useCryptoPrices } from "@/hooks/use-crypto-prices";
import { formatPrice, formatPercent } from "@/lib/utils";
import Image from "next/image";

export function LivePrices() {
  const { tokens, loading } = useCryptoPrices();

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Live Prices</h2>
            <p className="text-muted-foreground text-sm mt-1">Real-time cryptocurrency prices</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Live
          </div>
        </motion.div>

        <GlassCard padding="none" className="overflow-hidden">
          <div className="overflow-x-auto scrollbar-hide">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left text-xs font-medium text-muted-foreground px-6 py-4">#</th>
                  <th className="text-left text-xs font-medium text-muted-foreground px-6 py-4">Name</th>
                  <th className="text-right text-xs font-medium text-muted-foreground px-6 py-4">Price</th>
                  <th className="text-right text-xs font-medium text-muted-foreground px-6 py-4 hidden sm:table-cell">24h %</th>
                  <th className="text-right text-xs font-medium text-muted-foreground px-6 py-4 hidden md:table-cell">7d %</th>
                  <th className="text-right text-xs font-medium text-muted-foreground px-6 py-4 hidden lg:table-cell">Market Cap</th>
                  <th className="text-right text-xs font-medium text-muted-foreground px-6 py-4 hidden lg:table-cell">Volume (24h)</th>
                </tr>
              </thead>
              <tbody>
                {loading
                  ? Array.from({ length: 5 }).map((_, i) => (
                      <tr key={i} className="border-b border-border/30">
                        <td colSpan={7}><TokenRowSkeleton /></td>
                      </tr>
                    ))
                  : tokens.slice(0, 10).map((token, index) => {
                      const change24h = token.price_change_percentage_24h ?? 0;
                      const change7d = token.price_change_percentage_7d_in_currency ?? 0;
                      return (
                        <tr
                          key={token.id}
                          className="border-b border-border/30 hover:bg-accent/30 transition-colors cursor-pointer"
                        >
                          <td className="px-6 py-4 text-sm text-muted-foreground">{index + 1}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-8 rounded-full bg-muted overflow-hidden flex-shrink-0">
                                {token.image && (
                                  <Image
                                    src={token.image}
                                    alt={token.name}
                                    width={32}
                                    height={32}
                                    className="h-full w-full object-cover"
                                    unoptimized
                                  />
                                )}
                              </div>
                              <div>
                                <div className="font-medium text-sm">{token.name}</div>
                                <div className="text-xs text-muted-foreground uppercase">{token.symbol}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right font-mono text-sm">
                            {formatPrice(token.current_price)}
                          </td>
                          <td className="px-6 py-4 text-right hidden sm:table-cell">
                            <span className={`inline-flex items-center gap-1 text-sm font-mono ${change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                              {change24h >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                              {formatPercent(change24h)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right hidden md:table-cell">
                            <span className={`text-sm font-mono ${change7d >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                              {formatPercent(change7d)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right text-sm font-mono hidden lg:table-cell">
                            ${(token.market_cap / 1e9).toFixed(2)}B
                          </td>
                          <td className="px-6 py-4 text-right text-sm text-muted-foreground hidden lg:table-cell">
                            ${(token.total_volume / 1e6).toFixed(0)}M
                          </td>
                        </tr>
                      );
                    })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
