"use client";

import { motion } from "framer-motion";
import { Cpu, Activity, Gauge, Database, Zap, Clock } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { getChainMetrics } from "@/lib/api";
import { formatNumber } from "@/lib/utils";

export function ChainMetrics() {
  const metrics = getChainMetrics();

  const items = [
    { icon: Database, label: "Total Value Locked", value: `$${formatNumber(metrics.totalTvl)}`, sub: "Across all chains" },
    { icon: Activity, label: "24h Volume", value: `$${formatNumber(metrics.volume24h)}`, sub: "Total trading volume" },
    { icon: Zap, label: "24h Fees", value: `$${formatNumber(metrics.totalFees24h)}`, sub: "Generated for LPs" },
    { icon: Users, label: "Active Users", value: formatNumber(metrics.activeUsers24h), sub: "Unique wallets" },
    { icon: Cpu, label: "Total Txns", value: formatNumber(metrics.totalTransactions), sub: "All time" },
    { icon: Clock, label: "Avg Block Time", value: `${metrics.averageBlockTime}s`, sub: `Gas: ${metrics.gasPrice} Gwei` },
  ];

  // Import Users icon from lucide
  const Users = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );

  return (
    <section className="py-12 md:py-16 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold">Chain Metrics</h2>
          <p className="text-muted-foreground text-sm mt-1">Live blockchain network statistics</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <GlassCard key={index} hover padding="md">
                <div className="flex flex-col gap-3">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{item.label}</div>
                    <div className="text-lg font-bold">{item.value}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{item.sub}</div>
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
