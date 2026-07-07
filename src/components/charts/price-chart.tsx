"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { CHART_TIMEFRAMES, type ChartTimeframe } from "@/lib/constants";
import { ChartDataPoint } from "@/lib/types";
import { cn, formatPrice, getTimeframeDays } from "@/lib/utils";
import { GlassCard } from "@/components/shared/glass-card";
import { ChartSkeleton } from "@/components/shared/skeleton";
import { useTokenChart } from "@/hooks/use-crypto-prices";

interface PriceChartProps {
  tokenId?: string;
  tokenName?: string;
  currentPrice?: number;
  priceChange?: number;
  chartData?: ChartDataPoint[];
  loading?: boolean;
}

export function PriceChart({
  tokenId = "bitcoin",
  tokenName = "Bitcoin",
  currentPrice = 0,
  priceChange = 0,
  chartData: externalData,
  loading: externalLoading,
}: PriceChartProps) {
  const [timeframe, setTimeframe] = useState<ChartTimeframe>("7D");
  const days = getTimeframeDays(timeframe);

  const { chartData: fetchedData, loading: fetchLoading } = useTokenChart(tokenId, days);

  const chartData = externalData || fetchedData;
  const loading = externalLoading ?? fetchLoading;

  const isPositive = priceChange >= 0;
  const chartColor = isPositive ? "#22c55e" : "#ef4444";
  const chartGradientId = `price-gradient-${tokenId.replace(/\W/g, "")}`;

  const formattedData = useMemo(
    () =>
      chartData.map((d) => ({
        ...d,
        time: new Date(d.timestamp).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          ...(days <= 1 ? { hour: "numeric", minute: "2-digit" } : {}),
        }),
      })),
    [chartData, days]
  );

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-card !p-3 !rounded-xl shadow-2xl">
          <p className="text-xs text-muted-foreground mb-1">{data.time}</p>
          <p className="text-lg font-bold font-mono">{formatPrice(data.close)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <GlassCard padding="lg">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold">{tokenName} Price</h3>
            {currentPrice > 0 && (
              <span className="text-lg font-bold font-mono">{formatPrice(currentPrice)}</span>
            )}
          </div>
          {priceChange !== 0 && (
            <span className={cn("text-sm font-mono", isPositive ? "text-green-500" : "text-red-500")}>
              {isPositive ? "+" : ""}{priceChange.toFixed(2)}% (24h)
            </span>
          )}
        </div>
        <div className="flex gap-1 bg-muted rounded-lg p-1">
          {CHART_TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                timeframe === tf
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <ChartSkeleton />
      ) : (
        <div className="h-[350px] sm:h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={formattedData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id={chartGradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chartColor} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={chartColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.3} />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(value) => {
                  if (days <= 1) return value.split(",")[1]?.trim() || value;
                  return value;
                }}
                interval="preserveStartEnd"
                minTickGap={40}
              />
              <YAxis
                domain={["auto", "auto"]}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(value) => formatPrice(value)}
                width={80}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="close"
                stroke={chartColor}
                strokeWidth={2}
                fill={`url(#${chartGradientId})`}
                dot={false}
                activeDot={{
                  r: 4,
                  fill: chartColor,
                  stroke: "hsl(var(--background))",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </GlassCard>
  );
}
