import { TokenPrice, DexSearchResult, DexPair, ChartDataPoint, TrendingToken } from "./types";

const CACHE_DURATION = 60_000; // 1 minute
const cache = new Map<string, { data: unknown; timestamp: number }>();

async function fetchWithCache<T>(url: string, revalidate = CACHE_DURATION): Promise<T> {
  const cached = cache.get(url);
  if (cached && Date.now() - cached.timestamp < revalidate) {
    return cached.data as T;
  }

  try {
    const response = await fetch(url, { next: { revalidate: revalidate / 1000 } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    cache.set(url, { data, timestamp: Date.now() });
    return data as T;
  } catch (error) {
    const cached = cache.get(url);
    if (cached) return cached.data as T;
    throw error;
  }
}

// CoinGecko API
const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

export async function getTopTokens(): Promise<TokenPrice[]> {
  try {
    return await fetchWithCache<TokenPrice[]>(
      `${COINGECKO_BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h%2C7d`,
      30_000
    );
  } catch {
    return [];
  }
}

export async function getTrendingTokens(): Promise<TrendingToken[]> {
  try {
    const data = await fetchWithCache<{ coins: TrendingToken[] }>(
      `${COINGECKO_BASE}/search/trending`,
      60_000
    );
    return data.coins || [];
  } catch {
    return [];
  }
}

export async function getTokenPrice(tokenId: string): Promise<TokenPrice | null> {
  try {
    const data = await fetchWithCache<TokenPrice[]>(
      `${COINGECKO_BASE}/coins/markets?vs_currency=usd&ids=${tokenId}&order=market_cap_desc&per_page=1&page=1&sparkline=true&price_change_percentage=24h`,
      30_000
    );
    return data[0] || null;
  } catch {
    return null;
  }
}

export async function getTokenChartData(
  tokenId: string,
  days: number
): Promise<ChartDataPoint[]> {
  try {
    const data = await fetchWithCache<{ prices: [number, number][] }>(
      `${COINGECKO_BASE}/coins/${tokenId}/market_chart?vs_currency=usd&days=${days}`,
      60_000
    );
    return data.prices.map(([timestamp, price]) => ({
      timestamp,
      open: price,
      high: price,
      low: price,
      close: price,
      volume: 0,
    }));
  } catch {
    return generateMockChartData(days);
  }
}

// DexScreener API
const DEXSCREENER_BASE = "https://api.dexscreener.com/latest/dex";

export async function searchPairs(query: string): Promise<DexPair[]> {
  try {
    const data = await fetchWithCache<DexSearchResult>(
      `${DEXSCREENER_BASE}/search?q=${query}`,
      30_000
    );
    return data.pairs || [];
  } catch {
    return [];
  }
}

export async function getPairByAddress(chainId: string, address: string): Promise<DexPair | null> {
  try {
    const data = await fetchWithCache<{ pair: DexPair }>(
      `${DEXSCREENER_BASE}/pairs/${chainId}/${address}`,
      15_000
    );
    return data.pair || null;
  } catch {
    return null;
  }
}

export async function getTokenPairs(tokenAddress: string): Promise<DexPair[]> {
  try {
    const data = await fetchWithCache<{ pairs: DexPair[] }>(
      `${DEXSCREENER_BASE}/tokens/${tokenAddress}`,
      15_000
    );
    return data.pairs || [];
  } catch {
    return [];
  }
}

// Global crypto metrics
export async function getGlobalMetrics() {
  try {
    const data = await fetchWithCache<{
      data: {
        total_market_cap: { usd: number };
        total_volume: { usd: number };
        btc_dominance: number;
        eth_dominance: number;
        market_cap_change_percentage_24h_usd: number;
        active_cryptocurrencies: number;
        markets: number;
      };
    }>(`${COINGECKO_BASE}/global`, 60_000);
    return data.data;
  } catch {
    return null;
  }
}

// Generate mock chart data for demo when APIs don't work
export function generateMockChartData(days: number): ChartDataPoint[] {
  const points: ChartDataPoint[] = [];
  const now = Date.now();
  const interval = days <= 1 ? 3600000 : 86400000; // 1 hour or 1 day
  const count = days <= 1 ? 24 : days;
  let price = days <= 1 ? 0.042 : 0.038;

  for (let i = count; i >= 0; i--) {
    const change = (Math.random() - 0.48) * (price * 0.04);
    price += change;
    if (price < 0.01) price = 0.01;
    points.push({
      timestamp: now - i * interval,
      open: price - change,
      high: price + Math.random() * price * 0.02,
      low: price - Math.random() * price * 0.02,
      close: price,
      volume: Math.random() * 1000000 + 500000,
    });
  }
  return points;
}

// Mock data generators for fallback / demo
export function getMockTokens(): TokenPrice[] {
  const tokens = [
    { id: "bitcoin", symbol: "BTC", name: "Bitcoin", price: 67542, change24h: 2.34, mcap: 1.32e12, vol: 28e9, img: "https://assets.coingecko.com/coins/images/1/small/bitcoin.png" },
    { id: "ethereum", symbol: "ETH", name: "Ethereum", price: 3456.78, change24h: -1.23, mcap: 415e9, vol: 15.6e9, img: "https://assets.coingecko.com/coins/images/279/small/ethereum.png" },
    { id: "binancecoin", symbol: "BNB", name: "BNB", price: 582.34, change24h: 0.87, mcap: 89.2e9, vol: 1.8e9, img: "https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png" },
    { id: "solana", symbol: "SOL", name: "Solana", price: 145.67, change24h: 5.42, mcap: 64.8e9, vol: 3.2e9, img: "https://assets.coingecko.com/coins/images/4128/small/solana.png" },
    { id: "ripple", symbol: "XRP", name: "XRP", price: 0.6245, change24h: -0.56, mcap: 33.9e9, vol: 1.1e9, img: "https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png" },
    { id: "cardano", symbol: "ADA", name: "Cardano", price: 0.4567, change24h: 1.89, mcap: 16.1e9, vol: 0.5e9, img: "https://assets.coingecko.com/coins/images/975/small/cardano.png" },
    { id: "avalanche-2", symbol: "AVAX", name: "Avalanche", price: 35.89, change24h: -2.15, mcap: 13.7e9, vol: 0.8e9, img: "https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png" },
    { id: "dogecoin", symbol: "DOGE", name: "Dogecoin", price: 0.1234, change24h: 3.21, mcap: 17.6e9, vol: 1.3e9, img: "https://assets.coingecko.com/coins/images/5/small/dogecoin.png" },
    { id: "polkadot", symbol: "DOT", name: "Polkadot", price: 7.89, change24h: 0.45, mcap: 10.9e9, vol: 0.4e9, img: "https://assets.coingecko.com/coins/images/12171/small/polkadot.png" },
    { id: "chainlink", symbol: "LINK", name: "Chainlink", price: 14.56, change24h: -1.78, mcap: 8.5e9, vol: 0.6e9, img: "https://assets.coingecko.com/coins/images/877/small/chainlink-new-logo.png" },
    { id: "near", symbol: "NEAR", name: "NEAR Protocol", price: 5.67, change24h: 4.32, mcap: 6.2e9, vol: 0.3e9, img: "https://assets.coingecko.com/coins/images/10365/small/near.png" },
    { id: "polygon", symbol: "MATIC", name: "Polygon", price: 0.7234, change24h: -0.98, mcap: 6.7e9, vol: 0.4e9, img: "https://assets.coingecko.com/coins/images/4713/small/matic-token-icon.png" },
  ];
  return tokens.map((t) => ({
    id: t.id,
    symbol: t.symbol,
    name: t.name,
    current_price: t.price,
    market_cap: t.mcap,
    market_cap_rank: 0,
    total_volume: t.vol,
    price_change_percentage_24h: t.change24h,
    price_change_percentage_7d_in_currency: t.change24h * (Math.random() * 2 + 0.5),
    circulating_supply: 0,
    total_supply: 0,
    image: t.img,
    sparkline_in_7d: { price: Array.from({ length: 168 }, () => t.price * (1 + (Math.random() - 0.5) * 0.1)) },
  }));
}

export function getChainMetrics() {
  return {
    totalTvl: 2.45e9,
    volume24h: 342_000_000,
    totalFees24h: 1_025_000,
    activeUsers24h: 245_678,
    totalTransactions: 1_234_567,
    averageBlockTime: 2.8,
    gasPrice: 5.2,
  };
}
