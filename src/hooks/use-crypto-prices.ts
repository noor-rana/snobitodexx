"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { TokenPrice, TrendingToken, ChartDataPoint } from "@/lib/types";
import {
  getTopTokens,
  getTrendingTokens,
  getTokenChartData,
  getGlobalMetrics,
  getMockTokens,
  generateMockChartData,
} from "@/lib/api";

const POLL_INTERVAL = 30_000; // 30 seconds

export function useCryptoPrices() {
  const [tokens, setTokens] = useState<TokenPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchPrices = useCallback(async () => {
    try {
      const data = await getTopTokens();
      if (data.length > 0) {
        setTokens(data);
      } else {
        // Fallback to mock data
        setTokens(getMockTokens());
      }
      setError(null);
    } catch {
      setTokens(getMockTokens());
      setError(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrices();
    intervalRef.current = setInterval(fetchPrices, POLL_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchPrices]);

  return { tokens, loading, error, refetch: fetchPrices };
}

export function useTrendingTokens() {
  const [trending, setTrending] = useState<TrendingToken[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const data = await getTrendingTokens();
        setTrending(data);
      } catch {
        setTrending([]);
      } finally {
        setLoading(false);
      }
    }
    fetch();
    const interval = setInterval(fetch, 120_000);
    return () => clearInterval(interval);
  }, []);

  return { trending, loading };
}

export function useTokenChart(tokenId: string, days: number) {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    async function fetch() {
      try {
        const data = await getTokenChartData(tokenId, days);
        if (data.length > 0) {
          setChartData(data);
        } else {
          setChartData(generateMockChartData(days));
        }
      } catch {
        setChartData(generateMockChartData(days));
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, [tokenId, days]);

  return { chartData, loading };
}

export function useGlobalMetrics() {
  const [metrics, setMetrics] = useState<{
    totalMarketCap: number;
    totalVolume: number;
    btcDominance: number;
    marketCapChange: number;
    activeCurrencies: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const data = await getGlobalMetrics();
        if (data) {
          setMetrics({
            totalMarketCap: data.total_market_cap.usd,
            totalVolume: data.total_volume.usd,
            btcDominance: data.btc_dominance,
            marketCapChange: data.market_cap_change_percentage_24h_usd,
            activeCurrencies: data.active_cryptocurrencies,
          });
        }
      } catch {
        // Set fallback metrics
        setMetrics({
          totalMarketCap: 2.45e12,
          totalVolume: 85.6e9,
          btcDominance: 52.3,
          marketCapChange: 1.25,
          activeCurrencies: 10456,
        });
      } finally {
        setLoading(false);
      }
    }
    fetch();
    const interval = setInterval(fetch, 60_000);
    return () => clearInterval(interval);
  }, []);

  return { metrics, loading };
}
