"use client";

import { motion } from "framer-motion";
import { Wallet, TrendingUp, TrendingDown, PieChart, ExternalLink, Copy, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { formatCurrency, formatPrice, formatPercent, shortenAddress } from "@/lib/utils";

const mockPortfolio = {
  totalValue: 45230.67,
  totalPnl24h: 1234.56,
  pnlPercent24h: 2.78,
  positions: [
    { token: "ETH", name: "Ethereum", amount: 4.5, price: 3456.78, value: 15555.51, pnl24h: -234.56, pnlPercent: -1.49, share: 34.4, color: "bg-blue-500" },
    { token: "BTC", name: "Bitcoin", amount: 0.12, price: 67542, value: 8105.04, pnl24h: 189.45, pnlPercent: 2.34, share: 17.9, color: "bg-orange-500" },
    { token: "BNB", name: "BNB", amount: 8.5, price: 582.34, value: 4949.89, pnl24h: 42.3, pnlPercent: 0.87, share: 10.9, color: "bg-yellow-500" },
    { token: "SOL", name: "Solana", amount: 25, price: 145.67, value: 3641.75, pnl24h: 187.5, pnlPercent: 5.42, share: 8.1, color: "bg-purple-500" },
    { token: "CAKE", name: "PancakeSwap", amount: 500, price: 2.45, value: 1225.0, pnl24h: -15.75, pnlPercent: -1.27, share: 2.7, color: "bg-green-500" },
    { token: "USDT", name: "Tether", amount: 8500, price: 1.0, value: 8500.0, pnl24h: 0, pnlPercent: 0, share: 18.8, color: "bg-teal-500" },
    { token: "ICE", name: "Iceland Project", amount: 75000, price: 0.0427, value: 3202.5, pnl24h: 356.25, pnlPercent: 12.5, share: 7.1, color: "bg-cyan-500" },
  ],
  transactions: [
    { type: "swap", pair: "ETH → USDT", amount: "$1,250.00", time: "2 min ago", status: "confirmed" },
    { type: "swap", pair: "USDT → ICE", amount: "$500.00", time: "15 min ago", status: "confirmed" },
    { type: "addLiquidity", pair: "ICE/BNB", amount: "$2,000.00", time: "1 hour ago", status: "confirmed" },
    { type: "swap", pair: "BNB → CAKE", amount: "$750.00", time: "3 hours ago", status: "confirmed" },
    { type: "stake", pair: "CAKE Staking", amount: "$500.00", time: "6 hours ago", status: "pending" },
  ],
};

export default function PortfolioPage() {
  const portfolio = mockPortfolio;

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Wallet className="h-5 w-5 text-cyan-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Portfolio</h1>
              <p className="text-sm text-muted-foreground">Track your holdings and performance</p>
            </div>
          </div>

          {/* Portfolio Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <GlassCard padding="lg" className="lg:col-span-2">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Total Portfolio Value</div>
                  <div className="text-3xl font-bold">${portfolio.totalValue.toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground mb-1">24h Change</div>
                  <div className={`text-lg font-bold flex items-center gap-1 ${portfolio.totalPnl24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {portfolio.totalPnl24h >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {portfolio.pnlPercent24h >= 0 ? "+" : ""}{portfolio.pnlPercent24h.toFixed(2)}%
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <Button variant="outline" size="sm" className="gap-1">
                  <ExternalLink className="h-3 w-3" />
                  View on Explorer
                </Button>
                <Button variant="outline" size="sm" className="gap-1">
                  <Copy className="h-3 w-3" />
                  Copy Address
                </Button>
              </div>

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>Wallet: {shortenAddress("0x1234567890abcdef1234567890abcdef12345678")}</span>
                <Badge variant="success">Connected</Badge>
              </div>
            </GlassCard>

            <GlassCard padding="lg">
              <div className="flex items-center gap-2 mb-4">
                <PieChart className="h-4 w-4" />
                <h3 className="font-semibold">Asset Allocation</h3>
              </div>
              <div className="space-y-3">
                {portfolio.positions.map((pos, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`h-2.5 w-2.5 rounded-full ${pos.color}`} />
                    <span className="text-sm flex-1">{pos.token}</span>
                    <span className="text-sm font-mono">{pos.share.toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Holdings Table */}
          <GlassCard padding="none" className="mb-8 overflow-hidden">
            <div className="px-6 py-4 border-b border-border/50">
              <h3 className="font-semibold">Holdings</h3>
            </div>
            <div className="overflow-x-auto scrollbar-hide">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/30 text-xs text-muted-foreground">
                    <th className="text-left px-6 py-3 font-medium">Asset</th>
                    <th className="text-right px-6 py-3 font-medium">Balance</th>
                    <th className="text-right px-6 py-3 font-medium hidden sm:table-cell">Price</th>
                    <th className="text-right px-6 py-3 font-medium">Value</th>
                    <th className="text-right px-6 py-3 font-medium hidden md:table-cell">24h P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolio.positions.map((pos, i) => {
                    const isPositive = pos.pnlPercent >= 0;
                    return (
                      <tr key={i} className="border-b border-border/20 hover:bg-accent/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`h-8 w-8 rounded-full ${pos.color} flex items-center justify-center text-white text-xs font-bold`}>
                              {pos.token.slice(0, 2)}
                            </div>
                            <div>
                              <div className="font-medium text-sm">{pos.token}</div>
                              <div className="text-xs text-muted-foreground">{pos.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-sm">{pos.amount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right font-mono text-sm hidden sm:table-cell">{formatPrice(pos.price)}</td>
                        <td className="px-6 py-4 text-right font-mono text-sm font-medium">${pos.value.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right hidden md:table-cell">
                          <span className={`inline-flex items-center gap-1 text-sm font-mono ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                            {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                            {formatPercent(pos.pnlPercent)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </GlassCard>

          {/* Recent Transactions */}
          <GlassCard padding="none" className="overflow-hidden">
            <div className="px-6 py-4 border-b border-border/50">
              <h3 className="font-semibold">Recent Transactions</h3>
            </div>
            <div className="divide-y divide-border/30">
              {portfolio.transactions.map((tx, i) => (
                <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-accent/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs ${
                      tx.type === 'swap' ? 'bg-blue-500/10 text-blue-500' :
                      tx.type === 'addLiquidity' ? 'bg-green-500/10 text-green-500' :
                      'bg-purple-500/10 text-purple-500'
                    }`}>
                      {tx.type === 'swap' ? 'S' : tx.type === 'addLiquidity' ? 'L' : 'K'}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{tx.pair}</div>
                      <div className="text-xs text-muted-foreground">{tx.time}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{tx.amount}</div>
                    <Badge variant={tx.status === 'confirmed' ? 'success' : 'warning'} className="text-[10px]">
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
