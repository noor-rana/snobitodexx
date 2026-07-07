"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Activity, DollarSign, Globe, Zap } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { PriceChart } from "@/components/charts/price-chart";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { getChainMetrics, getMockTokens } from "@/lib/api";

export default function AnalyticsPage() {
  const metrics = getChainMetrics();
  const tokens = getMockTokens();
  const btc = tokens[0];
  const eth = tokens[1];

  const overviewStats = [
    { label: "Total Market Cap", value: formatCurrency(2.45e12), change: "+1.25%", color: "text-blue-500" },
    { label: "24h Volume", value: formatCurrency(85.6e9), change: "+3.42%", color: "text-green-500" },
    { label: "DeFi TVL", value: formatCurrency(metrics.totalTvl), change: "+2.15%", color: "text-purple-500" },
    { label: "Active Wallets", value: (metrics.activeUsers24h / 1000).toFixed(0) + "K", change: "+5.67%", color: "text-cyan-500" },
  ];

  const dexStats = [
    { label: "Total Volume (24h)", value: formatCurrency(metrics.volume24h), icon: Activity },
    { label: "Total Fees (24h)", value: formatCurrency(metrics.totalFees24h), icon: DollarSign },
    { label: "Avg Block Time", value: `${metrics.averageBlockTime}s`, icon: Zap },
    { label: "Gas Price", value: `${metrics.gasPrice} Gwei`, icon: Zap },
  ];

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-indigo-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Analytics</h1>
              <p className="text-sm text-muted-foreground">Platform statistics and market data</p>
            </div>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {overviewStats.map((stat, i) => (
              <GlassCard key={i} hover padding="md">
                <div className="flex flex-col gap-1">
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                  <div className="text-xl font-bold">{stat.value}</div>
                  <div className={`text-xs font-medium ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* BTC Chart */}
          <div className="mb-8">
            <PriceChart
              tokenId="bitcoin"
              tokenName="Bitcoin (BTC)"
              currentPrice={btc.current_price}
              priceChange={btc.price_change_percentage_24h}
            />
          </div>

          {/* ETH Chart */}
          <div className="mb-8">
            <PriceChart
              tokenId="ethereum"
              tokenName="Ethereum (ETH)"
              currentPrice={eth.current_price}
              priceChange={eth.price_change_percentage_24h}
            />
          </div>

          {/* DEX Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {dexStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <GlassCard key={i} hover padding="md">
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{stat.label}</div>
                    <div className="text-lg font-bold">{stat.value}</div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          {/* Protocol Fee Info */}
          <GlassCard padding="lg" className="mt-8">
            <h3 className="font-semibold mb-4">Protocol Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Total Transactions</div>
                <div className="text-lg font-bold">{formatNumber(metrics.totalTransactions)}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Active Users (24h)</div>
                <div className="text-lg font-bold">{formatNumber(metrics.activeUsers24h)}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Avg Block Time</div>
                <div className="text-lg font-bold">{metrics.averageBlockTime}s</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Gas Price</div>
                <div className="text-lg font-bold">{metrics.gasPrice} Gwei</div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
