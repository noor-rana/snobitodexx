"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, TrendingUp, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MOCK_STAKING_POOLS } from "@/lib/constants";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default function StakingPage() {
  const [activeTab, setActiveTab] = useState("pools");

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Lock className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Staking</h1>
              <p className="text-sm text-muted-foreground">Stake tokens and earn passive rewards</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-8">
              <TabsTrigger value="pools">Staking Pools</TabsTrigger>
              <TabsTrigger value="active">Your Stakes</TabsTrigger>
            </TabsList>

            <TabsContent value="pools">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_STAKING_POOLS.map((pool, index) => (
                  <GlassCard key={pool.id} hover padding="lg" glow={pool.apr >= 100}>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                            {pool.token.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <h3 className="font-bold">{pool.name}</h3>
                            <div className="text-xs text-muted-foreground">
                              {pool.lockPeriod > 0 ? `${pool.lockPeriod}-day lock` : "Flexible"}
                            </div>
                          </div>
                        </div>
                        {pool.apr >= 100 && (
                          <Badge variant="premium" className="animate-pulse_glow">HOT</Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3 p-3 bg-accent/30 rounded-xl">
                        <div>
                          <div className="text-xs text-muted-foreground">APR</div>
                          <div className="text-lg font-bold text-green-500">{pool.apr.toFixed(0)}%</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">TVL</div>
                          <div className="text-lg font-bold">{formatCurrency(pool.tvl)}</div>
                        </div>
                      </div>

                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Total Staked</span>
                          <span className="font-medium text-foreground">{pool.totalStaked.toLocaleString()} {pool.token.symbol}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Reward Token</span>
                          <span className="font-medium text-foreground">{pool.rewardToken.symbol}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Lock Period</span>
                          <span className="font-medium text-foreground">
                            {pool.lockPeriod > 0 ? `${pool.lockPeriod} Days` : "Flexible"}
                          </span>
                        </div>
                      </div>

                      <Button variant="gradient" size="sm" className="w-full">
                        Stake {pool.token.symbol}
                      </Button>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="active">
              <GlassCard padding="lg">
                <div className="text-center py-12 text-muted-foreground">
                  <Unlock className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p className="font-medium mb-1">No Active Stakes</p>
                  <p className="text-sm mb-6">Connect your wallet and stake tokens to start earning</p>
                  <Button variant="outline">Connect Wallet</Button>
                </div>
              </GlassCard>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
