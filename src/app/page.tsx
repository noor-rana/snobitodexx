"use client";

import { Hero } from "@/components/home/hero";
import { IceBanner } from "@/components/home/ice-banner";
import { LivePrices } from "@/components/home/live-prices";
import { TrendingTokens } from "@/components/home/trending-tokens";
import { GainersLosers } from "@/components/home/gainers-losers";
import { StatsSection } from "@/components/home/stats-section";
import { FeaturedFarms } from "@/components/home/featured-farms";
import { ChainMetrics } from "@/components/home/chain-metrics";
import { GlassCard } from "@/components/shared/glass-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <IceBanner />
      </div>
      <StatsSection />
      <LivePrices />
      <TrendingTokens />
      <GainersLosers />
      <FeaturedFarms />
      <ChainMetrics />

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <GlassCard padding="lg" glow gradient>
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-6">
                <Sparkles className="h-4 w-4" />
                Get Started Today
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Trade on <span className="gradient-text">NexusSwap</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto">
                Join thousands of traders and liquidity providers earning passive income across 6 chains.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/swap">
                  <Button variant="glow" size="xl" className="gap-2 text-base">
                    Start Trading <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/farms">
                  <Button variant="outline" size="xl" className="text-base">
                    Start Earning
                  </Button>
                </Link>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </>
  );
}
