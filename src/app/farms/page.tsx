"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Farm as FarmIcon, Search, Filter, TrendingUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/shared/glass-card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MOCK_FARMS } from "@/lib/constants";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default function FarmsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [sortBy, setSortBy] = useState<"apr" | "tvl" | "multiplier">("apr");

  const filteredFarms = MOCK_FARMS.filter((farm) => {
    const matchesSearch = farm.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || (filter === "active" && farm.isActive) || (filter === "inactive" && !farm.isActive);
    return matchesSearch && matchesFilter;
  }).sort((a, b) => {
    if (sortBy === "apr") return b.apr - a.apr;
    if (sortBy === "tvl") return b.tvl - a.tvl;
    return b.multiplier - a.multiplier;
  });

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-green-500/10 flex items-center justify-center">
              <FarmIcon className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Farms</h1>
              <p className="text-sm text-muted-foreground">Stake LP tokens to earn rewards</p>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search farms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              {(["all", "active", "inactive"] as const).map((f) => (
                <Button
                  key={f}
                  variant={filter === f ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(f)}
                  className="capitalize"
                >
                  {f}
                </Button>
              ))}
              <Button variant="outline" size="sm" className="gap-1">
                <Filter className="h-3 w-3" />
                {sortBy.toUpperCase()}
                <ChevronDown className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Farm Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFarms.map((farm, index) => (
              <GlassCard key={farm.id} hover padding="lg" glow={farm.multiplier >= 40}>
                <div className="flex flex-col gap-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                        {farm.multiplier}x
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold">{farm.name}</h3>
                          {farm.isActive && (
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Earn {farm.rewardToken.symbol}
                        </div>
                      </div>
                    </div>
                    {farm.multiplier >= 40 && (
                      <Badge variant="premium" className="animate-pulse_glow">HOT</Badge>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 p-3 bg-accent/30 rounded-xl">
                    <div>
                      <div className="text-xs text-muted-foreground">APR</div>
                      <div className="text-xl font-bold text-green-500">{farm.apr.toFixed(0)}%</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">TVL</div>
                      <div className="text-xl font-bold">{formatCurrency(farm.tvl)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Your Stake</div>
                      <div className="text-sm font-medium">—</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Earned</div>
                      <div className="text-sm font-medium">—</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button variant="gradient" size="sm" className="flex-1">
                      Stake LP
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      Harvest
                    </Button>
                  </div>

                  {/* Detail Row */}
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Total Staked: {formatCurrency(farm.totalStaked)}</span>
                    <span>{farm.rewardPerDay.toLocaleString()} {farm.rewardToken.symbol}/day</span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
