"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Farm, TrendingUp, DollarSign, Users } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_FARMS } from "@/lib/constants";
import { formatCurrency, formatPercent } from "@/lib/utils";

export function FeaturedFarms() {
  const featured = MOCK_FARMS.slice(0, 4);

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
            <h2 className="text-2xl md:text-3xl font-bold">Featured Farms</h2>
            <p className="text-muted-foreground text-sm mt-1">Earn rewards by providing liquidity</p>
          </div>
          <Link href="/farms" className="text-sm text-primary hover:underline">
            View all farms →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featured.map((farm, index) => (
            <GlassCard key={farm.id} hover padding="md" glow>
              <div className="flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">{farm.name}</h3>
                      {farm.multiplier >= 40 && (
                        <Badge variant="premium" className="text-[10px] px-1.5 py-0">
                          HOT
                        </Badge>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {farm.rewardToken.symbol} Rewards
                    </div>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                    {farm.multiplier}x
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">APR</div>
                    <div className="text-lg font-bold text-green-500">{farm.apr.toFixed(0)}%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground mb-0.5">TVL</div>
                    <div className="text-lg font-bold">{formatCurrency(farm.tvl)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Total Staked</div>
                    <div className="text-sm font-medium">{formatCurrency(farm.totalStaked)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground mb-0.5">Daily Rewards</div>
                    <div className="text-sm font-medium">{farm.rewardPerDay.toLocaleString()} CAKE</div>
                  </div>
                </div>

                {/* CTA */}
                <Link href="/farms">
                  <Button variant="default" size="sm" className="w-full">
                    Farm Now
                  </Button>
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
