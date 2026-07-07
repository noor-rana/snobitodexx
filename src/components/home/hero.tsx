"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Zap, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

interface HeroProps {
  totalTvl?: number;
  volume24h?: number;
  activeUsers?: number;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Hero({ totalTvl = 2.45e9, volume24h = 342e6, activeUsers = 245678 }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 grid-lines" />
      <div className="hero-glow top-1/4 left-1/4 bg-blue-500 animate-pulse_glow" />
      <div className="hero-glow bottom-1/3 right-1/4 bg-purple-500 animate-pulse_glow" style={{ animationDelay: "2s" }} />
      <div className="hero-glow top-1/2 left-1/2 bg-indigo-500 animate-pulse_glow" style={{ animationDelay: "4s" }} />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-6">
              <Zap className="h-4 w-4" />
              Now Live on 6 Chains
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            Trade <span className="gradient-text">Anything</span>
            <br />
            Anywhere, Instantly
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            The next-generation decentralized exchange with lightning-fast swaps,
            deep liquidity, and premium DeFi tools across Ethereum, BSC, and more.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/swap">
              <Button variant="glow" size="xl" className="gap-2 text-base">
                Start Trading
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/farms">
              <Button variant="outline" size="xl" className="text-base">
                Start Earning
              </Button>
            </Link>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto"
          >
            <div className="glass-card p-4 text-center">
              <div className="text-xs font-medium text-muted-foreground mb-1">Total Value Locked</div>
              <div className="text-xl font-bold gradient-text">{formatCurrency(totalTvl)}</div>
            </div>
            <div className="glass-card p-4 text-center">
              <div className="text-xs font-medium text-muted-foreground mb-1">24h Volume</div>
              <div className="text-xl font-bold gradient-text">{formatCurrency(volume24h)}</div>
            </div>
            <div className="glass-card p-4 text-center">
              <div className="text-xs font-medium text-muted-foreground mb-1">Active Users</div>
              <div className="text-xl font-bold gradient-text">{(activeUsers / 1000).toFixed(1)}K</div>
            </div>
          </motion.div>

          {/* Feature badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-6 mt-10 text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-primary" /> 0.3% Avg. Slippage
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-primary" /> Audited Contracts
            </span>
            <span className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-primary" /> 6 Supported Chains
            </span>
            <span className="flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-primary" /> 500+ Trading Pairs
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
