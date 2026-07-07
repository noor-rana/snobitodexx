import { Network, Token } from "./types";

export const APP_NAME = "NexusSwap";
export const APP_DESCRIPTION =
  "Next-generation decentralized exchange with lightning-fast swaps, deep liquidity, and premium DeFi tools.";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://nexus-swap.vercel.app";

export const SUPPORTED_NETWORKS: Network[] = [
  {
    id: 1,
    name: "Ethereum",
    shortName: "ETH",
    chainId: 1,
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrl: process.env.NEXT_PUBLIC_ETHEREUM_RPC_URL || "https://eth.llamarpc.com",
    explorerUrl: "https://etherscan.io",
    icon: "/chains/ethereum.svg",
  },
  {
    id: 2,
    name: "BNB Smart Chain",
    shortName: "BSC",
    chainId: 56,
    nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
    rpcUrl: process.env.NEXT_PUBLIC_BSC_RPC_URL || "https://bsc-dataseed.binance.org",
    explorerUrl: "https://bscscan.com",
    icon: "/chains/bsc.svg",
  },
  {
    id: 3,
    name: "Polygon",
    shortName: "MATIC",
    chainId: 137,
    nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
    rpcUrl: process.env.NEXT_PUBLIC_POLYGON_RPC_URL || "https://polygon-rpc.com",
    explorerUrl: "https://polygonscan.com",
    icon: "/chains/polygon.svg",
  },
  {
    id: 4,
    name: "Arbitrum",
    shortName: "ARB",
    chainId: 42161,
    nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
    rpcUrl: process.env.NEXT_PUBLIC_ARBITRUM_RPC_URL || "https://arb1.arbitrum.io/rpc",
    explorerUrl: "https://arbiscan.io",
    icon: "/chains/arbitrum.svg",
  },
  {
    id: 5,
    name: "Base",
    shortName: "BASE",
    chainId: 8453,
    nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
    rpcUrl: process.env.NEXT_PUBLIC_BASE_RPC_URL || "https://mainnet.base.org",
    explorerUrl: "https://basescan.org",
    icon: "/chains/base.svg",
  },
  {
    id: 6,
    name: "Optimism",
    shortName: "OP",
    chainId: 10,
    nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
    rpcUrl: process.env.NEXT_PUBLIC_OPTIMISM_RPC_URL || "https://mainnet.optimism.io",
    explorerUrl: "https://optimistic.etherscan.io",
    icon: "/chains/optimism.svg",
  },
];

export const ICE_TOKEN: Token = {
  address: "0x0000000000000000000000000000000000000000", // placeholder
  name: "Iceland Project",
  symbol: "ICE",
  decimals: 18,
  logoURI: "/tokens/ice.png",
  chainId: 56,
  price: 0.0427,
  priceChange24h: 12.5,
  volume24h: 12500000,
  marketCap: 42700000,
  liquidity: 3200000,
};

export const POPULAR_TOKENS: Token[] = [
  {
    address: "0x2170Ed0880ac9A755fd29B2688956BD959F933F8",
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
    logoURI: "https://assets.coingecko.com/coins/images/279/small/ethereum.png",
    chainId: 56,
  },
  {
    address: "0x55d398326f99059fF775485246999027B3197955",
    name: "Tether USD",
    symbol: "USDT",
    decimals: 18,
    logoURI: "https://assets.coingecko.com/coins/images/325/small/Tether.png",
    chainId: 56,
  },
  {
    address: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
    name: "USD Coin",
    symbol: "USDC",
    decimals: 18,
    logoURI: "https://assets.coingecko.com/coins/images/6319/small/usdc.png",
    chainId: 56,
  },
  {
    address: "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",
    name: "Wrapped BNB",
    symbol: "WBNB",
    decimals: 18,
    logoURI: "https://assets.coingecko.com/coins/images/12591/small/binance-coin-logo.png",
    chainId: 56,
  },
  {
    address: "0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82",
    name: "PancakeSwap Token",
    symbol: "CAKE",
    decimals: 18,
    logoURI: "https://assets.coingecko.com/coins/images/12632/small/pancakeswap.png",
    chainId: 56,
  },
];

export const TOP_TOKENS_BY_MCAP = [
  { id: "bitcoin", symbol: "btc", name: "Bitcoin" },
  { id: "ethereum", symbol: "eth", name: "Ethereum" },
  { id: "tether", symbol: "usdt", name: "Tether" },
  { id: "binancecoin", symbol: "bnb", name: "BNB" },
  { id: "solana", symbol: "sol", name: "Solana" },
  { id: "ripple", symbol: "xrp", name: "XRP" },
  { id: "usd-coin", symbol: "usdc", name: "USDC" },
  { id: "cardano", symbol: "ada", name: "Cardano" },
  { id: "avalanche-2", symbol: "avax", name: "Avalanche" },
  { id: "dogecoin", symbol: "doge", name: "Dogecoin" },
  { id: "polkadot", symbol: "dot", name: "Polkadot" },
  { id: "chainlink", symbol: "link", name: "Chainlink" },
];

export const MOCK_FARMS = [
  {
    id: "farm-1",
    name: "ICE-BNB",
    token: { ...ICE_TOKEN },
    rewardToken: POPULAR_TOKENS[4],
    apr: 245.5,
    tvl: 12500000,
    multiplier: 40,
    isActive: true,
    totalStaked: 8500000,
    rewardPerDay: 15000,
  },
  {
    id: "farm-2",
    name: "ETH-BNB",
    token: POPULAR_TOKENS[0],
    rewardToken: POPULAR_TOKENS[4],
    apr: 85.2,
    tvl: 8500000,
    multiplier: 20,
    isActive: true,
    totalStaked: 4200000,
    rewardPerDay: 5000,
  },
  {
    id: "farm-3",
    name: "USDT-BNB",
    token: POPULAR_TOKENS[1],
    rewardToken: POPULAR_TOKENS[4],
    apr: 42.8,
    tvl: 6200000,
    multiplier: 10,
    isActive: true,
    totalStaked: 3100000,
    rewardPerDay: 2500,
  },
  {
    id: "farm-4",
    name: "CAKE-BNB",
    token: POPULAR_TOKENS[4],
    rewardToken: POPULAR_TOKENS[4],
    apr: 156.3,
    tvl: 15200000,
    multiplier: 30,
    isActive: true,
    totalStaked: 9800000,
    rewardPerDay: 10000,
  },
];

export const MOCK_STAKING_POOLS = [
  {
    id: "stake-1",
    name: "ICE Staking",
    token: ICE_TOKEN,
    apr: 185.0,
    tvl: 8500000,
    totalStaked: 199000000,
    lockPeriod: 30,
    rewardToken: ICE_TOKEN,
  },
  {
    id: "stake-2",
    name: "CAKE Staking",
    token: POPULAR_TOKENS[4],
    apr: 95.5,
    tvl: 52000000,
    totalStaked: 12500000,
    lockPeriod: 7,
    rewardToken: POPULAR_TOKENS[4],
  },
  {
    id: "stake-3",
    name: "ETH Staking",
    token: POPULAR_TOKENS[0],
    apr: 22.5,
    tvl: 42000000,
    totalStaked: 18500,
    lockPeriod: 0,
    rewardToken: POPULAR_TOKENS[0],
  },
];

export const CHART_TIMEFRAMES = ["1H", "24H", "7D", "30D", "1Y", "ALL"] as const;
export type ChartTimeframe = (typeof CHART_TIMEFRAMES)[number];

export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/nexusswap",
  telegram: "https://t.me/nexusswap",
  discord: "https://discord.gg/nexusswap",
  github: "https://github.com/nexusswap",
  medium: "https://medium.com/@nexusswap",
  docs: "https://docs.nexusswap.io",
};

export const NAV_LINKS = [
  { href: "/swap", label: "Swap" },
  { href: "/liquidity", label: "Liquidity" },
  { href: "/farms", label: "Farms" },
  { href: "/staking", label: "Staking" },
  { href: "/analytics", label: "Analytics" },
  { href: "/tokens", label: "Tokens" },
  { href: "/portfolio", label: "Portfolio" },
];

export const CHAIN_COLORS: Record<number, string> = {
  1: "#627EEA",
  56: "#F0B90B",
  137: "#8247E5",
  42161: "#2D374B",
  8453: "#0052FF",
  10: "#FF0420",
};
