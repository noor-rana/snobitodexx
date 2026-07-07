// Token Types
export interface Token {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  logoURI: string;
  chainId: number;
  price?: number;
  priceChange24h?: number;
  volume24h?: number;
  marketCap?: number;
  liquidity?: number;
}

export interface TokenPrice {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_24h: number;
  price_change_percentage_7d_in_currency?: number;
  circulating_supply: number;
  total_supply: number;
  image: string;
  sparkline_in_7d?: { price: number[] };
}

export interface TrendingToken {
  item: {
    id: string;
    coin_id: number;
    name: string;
    symbol: string;
    market_cap_rank: number;
    thumb: string;
    small: string;
    large: string;
    slug: string;
    price_btc: number;
    score: number;
    data: {
      price: number;
      price_change_percentage_24h: {
        usd: number;
      };
      market_cap: string;
      total_volume: string;
      sparkline: string;
    };
  };
}

// DEX / Pair Types
export interface DexPair {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  baseToken: {
    address: string;
    name: string;
    symbol: string;
  };
  quoteToken: {
    address: string;
    name: string;
    symbol: string;
  };
  priceNative: string;
  priceUsd: string;
  txns: {
    m5: { buys: number; sells: number };
    h1: { buys: number; sells: number };
    h6: { buys: number; sells: number };
    h24: { buys: number; sells: number };
  };
  volume: {
    h24: number;
    h6: number;
    h1: number;
    m5: number;
  };
  priceChange: {
    m5: number;
    h1: number;
    h6: number;
    h24: number;
  };
  liquidity: {
    usd: number;
    base: number;
    quote: number;
  };
  fdv: number;
  marketCap: number;
  pairCreatedAt: number;
}

export interface DexSearchResult {
  schemaVersion: string;
  pairs: DexPair[];
}

// Chart Types
export interface ChartDataPoint {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TimeSeriesDataPoint {
  time: number;
  value: number;
}

// Farm Types
export interface Farm {
  id: string;
  name: string;
  token: Token;
  rewardToken: Token;
  apr: number;
  tvl: number;
  multiplier: number;
  isActive: boolean;
  totalStaked: number;
  rewardPerDay: number;
}

// Staking Pool
export interface StakingPool {
  id: string;
  name: string;
  token: Token;
  apr: number;
  tvl: number;
  totalStaked: number;
  lockPeriod: number; // in days
  rewardToken: Token;
}

// Portfolio
export interface PortfolioPosition {
  token: Token;
  balance: number;
  valueUsd: number;
  pnl24h: number;
  pnlPercent24h: number;
  shareOfPortfolio: number;
}

// Transaction
export interface Transaction {
  hash: string;
  type: "swap" | "addLiquidity" | "removeLiquidity" | "stake" | "unstake" | "claim";
  tokenIn?: Token;
  tokenOut?: Token;
  amountIn?: number;
  amountOut?: number;
  timestamp: number;
  status: "pending" | "confirmed" | "failed";
  chainId: number;
}

// Network
export interface Network {
  id: number;
  name: string;
  shortName: string;
  chainId: number;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrl: string;
  explorerUrl: string;
  icon: string;
}

// Chain Metrics
export interface ChainMetrics {
  totalTvl: number;
  volume24h: number;
  totalFees24h: number;
  activeUsers24h: number;
  totalTransactions: number;
  averageBlockTime: number;
  gasPrice: number;
}

// Swap Types
export interface SwapRoute {
  fromToken: Token;
  toToken: Token;
  fromAmount: number;
  toAmount: number;
  priceImpact: number;
  route: string[];
  gasEstimate: number;
  minimumReceived: number;
  slippage: number;
}

// Wallet
export interface WalletInfo {
  address: string;
  balance: string;
  chainId: number;
  isConnected: boolean;
}
