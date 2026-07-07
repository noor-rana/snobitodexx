"use client";

import { motion } from "framer-motion";
import { TrendingUp, Flame } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { useTrendingTokens } from "@/hooks/use-crypto-prices";
import { formatPrice, formatPercent } from "@/lib/utils";
import { Skeleton } from "@/components/shared/skeleton";
import Image from "next/image";
import Link from "next/link";

export function TrendingTokens() {
  const { trending, loading } = useTrendingTokens();

  return (
    <section className="py-12 md:py-16 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              <Flame className="h-6 w-6 text-orange-500" />
              Trending Tokens
            </h2>
            <p className="text-muted-foreground text-sm mt-1">Most searched tokens right now</p>
          </div>
          <Link href="/tokens" className="text-sm text-primary hover:underline">
            View all →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <GlassCard key={i} padding="md">
                  <div className="space-y-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                </GlassCard>
              ))
            : trending.slice(0, 8).map((token, index) => {
                const data = token.item;
                const price = data.data.price;
                const change = data.data.price_change_percentage_24h?.usd ?? 0;

                return (
                  <GlassCard key={data.id} hover padding="md">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-muted overflow-hidden flex-shrink-0">
                          {data.thumb && (
                            <Image
                              src={data.thumb}
                              alt={data.name}
                              width={40}
                              height={40}
                              className="h-full w-full object-cover"
                              unoptimized
                            />
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{data.name}</div>
                          <div className="text-xs text-muted-foreground uppercase">{data.symbol}</div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground bg-muted/50 rounded-lg px-2 py-1">
                        #{data.market_cap_rank || "—"}
                      </div>
                    </div>
                    <div className="flex items-end justify-between">
                      <div className="text-lg font-bold font-mono">
                        {price ? formatPrice(price) : "—"}
                      </div>
                      <div className={`text-sm font-mono flex items-center gap-1 ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        <TrendingUp className="h-3 w-3" />
                        {change ? formatPercent(change) : "—"}
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
        </div>
      </div>
    </section>
  );
}
