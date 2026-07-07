"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Droplets, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/shared/glass-card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { POPULAR_TOKENS, MOCK_FARMS } from "@/lib/constants";
import { formatCurrency, cn } from "@/lib/utils";

export default function LiquidityPage() {
  const [activeTab, setActiveTab] = useState("add");
  const [token0, setToken0] = useState(POPULAR_TOKENS[0]);
  const [token1, setToken1] = useState(POPULAR_TOKENS[1]);
  const [amount0, setAmount0] = useState("");
  const [amount1, setAmount1] = useState("");

  const positions = MOCK_FARMS.map((f) => ({
    pair: f.name,
    token0: f.token,
    token1: { ...f.rewardToken },
    yourShare: Math.random() * 2 + 0.1,
    valueUsd: f.tvl * (Math.random() * 0.05 + 0.01),
    apr: f.apr,
  }));

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Droplets className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Liquidity</h1>
              <p className="text-sm text-muted-foreground">Provide liquidity and earn fees</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="w-full grid grid-cols-3">
              <TabsTrigger value="add">Add</TabsTrigger>
              <TabsTrigger value="remove">Remove</TabsTrigger>
              <TabsTrigger value="positions">Your Positions</TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              {/* Add Liquidity Tab */}
              {activeTab === "add" && (
                <motion.div
                  key="add"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <GlassCard padding="lg">
                    <div className="space-y-4">
                      <div className="text-sm text-muted-foreground mb-2">Select Pair</div>

                      {/* Token 0 */}
                      <div className="glass rounded-2xl p-4">
                        <div className="flex justify-between mb-2">
                          <span className="text-xs text-muted-foreground">Token 1</span>
                          <span className="text-xs text-muted-foreground">Balance: 12.5</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Input
                            type="number"
                            placeholder="0.0"
                            value={amount0}
                            onChange={(e) => setAmount0(e.target.value)}
                            className="text-2xl font-bold border-0 p-0 h-auto focus-visible:ring-0 bg-transparent"
                          />
                          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-accent shrink-0">
                            <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
                              {token0.symbol.slice(0, 2)}
                            </div>
                            <span className="text-sm font-medium">{token0.symbol}</span>
                          </div>
                        </div>
                      </div>

                      {/* + icon */}
                      <div className="flex justify-center">
                        <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center">
                          <Plus className="h-4 w-4" />
                        </div>
                      </div>

                      {/* Token 1 */}
                      <div className="glass rounded-2xl p-4">
                        <div className="flex justify-between mb-2">
                          <span className="text-xs text-muted-foreground">Token 2</span>
                          <span className="text-xs text-muted-foreground">Balance: 1,245.67</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Input
                            type="number"
                            placeholder="0.0"
                            value={amount1}
                            onChange={(e) => setAmount1(e.target.value)}
                            className="text-2xl font-bold border-0 p-0 h-auto focus-visible:ring-0 bg-transparent"
                          />
                          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-accent shrink-0">
                            <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
                              {token1.symbol.slice(0, 2)}
                            </div>
                            <span className="text-sm font-medium">{token1.symbol}</span>
                          </div>
                        </div>
                      </div>

                      {/* Pool Info */}
                      <div className="p-4 bg-accent/30 rounded-xl space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Share of Pool</span>
                          <span className="font-medium">—</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Estimated APR</span>
                          <span className="font-medium text-green-500">42.8%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Pool TVL</span>
                          <span className="font-medium">{formatCurrency(6.2e6)}</span>
                        </div>
                      </div>

                      <Button variant="gradient" size="lg" className="w-full">
                        Connect Wallet to Add Liquidity
                      </Button>
                    </div>
                  </GlassCard>
                </motion.div>
              )}

              {/* Remove Liquidity Tab */}
              {activeTab === "remove" && (
                <motion.div
                  key="remove"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <GlassCard padding="lg">
                    <div className="text-center py-8 text-muted-foreground">
                      <Minus className="h-12 w-12 mx-auto mb-4 opacity-30" />
                      <p>Select a position to remove liquidity</p>
                    </div>
                  </GlassCard>
                </motion.div>
              )}

              {/* Positions Tab */}
              {activeTab === "positions" && (
                <motion.div
                  key="positions"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="space-y-4">
                    {positions.map((pos, i) => (
                      <GlassCard key={i} hover padding="md">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold border-2 border-background z-10">
                                {pos.token0.symbol.slice(0, 2)}
                              </div>
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white text-xs font-bold border-2 border-background">
                                {pos.token1.symbol.slice(0, 2)}
                              </div>
                            </div>
                            <div>
                              <div className="font-medium text-sm">{pos.pair}</div>
                              <div className="text-xs text-muted-foreground">{pos.yourShare.toFixed(4)}% of pool</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-sm">{formatCurrency(pos.valueUsd)}</div>
                            <div className="text-xs text-green-500">{pos.apr.toFixed(1)}% APR</div>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button variant="outline" size="sm" className="flex-1">Remove</Button>
                          <Button variant="secondary" size="sm" className="flex-1">Stake</Button>
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
