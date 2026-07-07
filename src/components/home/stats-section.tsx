"use client";

import { motion } from "framer-motion";
import { BarChart3, Wallet, DollarSign, Activity, TrendingUp, Users } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { useGlobalMetrics } from "@/hooks/use-crypto-prices";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { StatSkeleton } from "@/components/shared/skeleton";

export function StatsSection() {
  const { metrics, loading } = useGlobalMetrics();

  const stats = metrics
    ? [
        { icon: BarChart3, label: "Total Market Cap", value: formatCurrency(metrics.totalMarketCap), change: formatPercent(metrics.marketCapChange), color: "text-blue-500" },
        { icon: DollarSign, label: "24h Volume", value: formatCurrency(metrics.totalVolume), change: "", color: "text-green-500" },
        { icon: TrendingUp, label: "BTC Dominance", value: `${metrics.btcDominance.toFixed(1)}%`, change: "", color: "text-orange-500" },
        { icon: Activity, label: "Active Currencies", value: `${metrics.activeCurrencies.toLocaleString()}`, change: "", color: "text-purple-500" },
        { icon: Wallet, label: "Total Value Locked", value: formatCurrency(2.45e9), change: "+3.2%", color: "text-indigo-500" },
        { icon: Users, label: "Daily Active Users", value: "245.7K", change: "+12.5%", color: "text-cyan-500" },
      ]
    : [];

  return (
    <section className="py-12 md:py-16 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold">Market Overview</h2>
          <p className="text-muted-foreground text-sm mt-1">Global cryptocurrency market statistics</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <GlassCard key={i} padding="md">
                  <StatSkeleton />
                </GlassCard>
              ))
            : stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <GlassCard key={index} hover padding="md">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <div className={`h-8 w-8 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                      <div className="text-lg font-bold">{stat.value}</div>
                      {stat.change && (
                        <div className={`text-xs font-medium ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                          {stat.change}
                        </div>
                      )}
                    </div>
                  </GlassCard>
                );
              })}
        </div>
      </div>
    </section>
  );
}
