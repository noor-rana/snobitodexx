"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function IceBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10"
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-blue-500/5 to-transparent animate-shimmer" />
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse_glow" />
        <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl animate-pulse_glow" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-start sm:items-center gap-3 sm:gap-4">
          {/* ICE Icon */}
          <div className="hidden sm:flex h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 flex-shrink-0 items-center justify-center shadow-xl shadow-blue-500/20">
            <span className="text-white font-bold text-lg">ICE</span>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="premium" className="animate-pulse_glow gap-1">
                <Sparkles className="h-3 w-3" />
                NEW TOKEN LISTED
              </Badge>
              <Badge variant="success" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                +12.5%
              </Badge>
            </div>
            <h3 className="text-base sm:text-lg font-bold gradient-text leading-tight">
              Iceland Project (ICE)
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5 hidden sm:block">
              Trade ICE now with deep liquidity and lightning-fast swaps. Explore the future of decentralized finance.
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 sm:hidden">
              Trade ICE with deep liquidity
            </p>
          </div>
        </div>

        <Link href="/tokens/ice">
          <Button variant="gradient" size="lg" className="group gap-2 relative overflow-hidden">
            <span className="relative z-10">Trade ICE</span>
            <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
