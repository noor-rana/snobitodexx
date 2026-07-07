"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, ArrowUpDown } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { useCryptoPrices } from "@/hooks/use-crypto-prices";
import { formatPrice, formatPercent } from "@/lib/utils";
import { Skeleton } from "@/components/shared/skeleton";
import Image from "next/image";

export function GainersLosers() {
  const { tokens, loading } = useCryptoPrices();

  const sorted = [...tokens].filter(t => t.price_change_percentage_24h != null);
  const gainers = sorted.sort((a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)).slice(0, 5);
  const losers = sorted.sort((a, b) => (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0)).slice(0, 5);

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 mb-8"
        >
          <ArrowUpDown className="h-5 w-5 text-primary" />
          <h2 className="text-2xl md:text-3xl font-bold">Market Movers</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gainers */}
          <GlassCard padding="none">
            <div className="px-6 py-4 border-b border-border/50 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <h3 className="font-semibold text-sm">Top Gainers (24h)</h3>
            </div>
            <div className="divide-y divide-border/30">
              {loading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-4">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <Skeleton className="h-4 w-20 flex-1" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  ))
                : gainers.map((token, index) => (
                    <div
                      key={token.id}
                      className="flex items-center justify-between p-4 hover:bg-accent/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground w-5">{index + 1}</span>
                        <div className="h-8 w-8 rounded-full bg-muted overflow-hidden">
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
                          <div className="text-sm font-medium">{token.symbol.toUpperCase()}</div>
                          <div className="text-xs text-muted-foreground">{formatPrice(token.current_price)}</div>
                        </div>
                      </div>
                      <div className="text-sm font-mono text-green-500 font-semibold flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        {formatPercent(token.price_change_percentage_24h ?? 0)}
                      </div>
                    </div>
                  ))}
            </div>
          </GlassCard>

          {/* Losers */}
          <GlassCard padding="none">
            <div className="px-6 py-4 border-b border-border/50 flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-red-500" />
              <h3 className="font-semibold text-sm">Top Losers (24h)</h3>
            </div>
            <div className="divide-y divide-border/30">
              {loading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-4">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <Skeleton className="h-4 w-20 flex-1" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  ))
                : losers.map((token, index) => (
                    <div
                      key={token.id}
                      className="flex items-center justify-between p-4 hover:bg-accent/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground w-5">{index + 1}</span>
                        <div className="h-8 w-8 rounded-full bg-muted overflow-hidden">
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
                          <div className="text-sm font-medium">{token.symbol.toUpperCase()}</div>
                          <div className="text-xs text-muted-foreground">{formatPrice(token.current_price)}</div>
                        </div>
                      </div>
                      <div className="text-sm font-mono text-red-500 font-semibold flex items-center gap-1">
                        <TrendingDown className="h-3 w-3" />
                        {formatPercent(token.price_change_percentage_24h ?? 0)}
                      </div>
                    </div>
                  ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
