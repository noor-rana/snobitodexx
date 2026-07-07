# NexusSwap - Decentralized Exchange Frontend

A production-ready, enterprise-grade decentralized exchange (DEX) frontend inspired by PancakeSwap, built with Next.js 15, TypeScript, Tailwind CSS, and modern web technologies.

## Features

### 📊 Live Market Data
- Real-time cryptocurrency prices via CoinGecko API
- 24h price changes, trading volume, and market cap
- Trending tokens and market movers
- Global market statistics and chain metrics

### 🔄 DEX Features
- **Swap Interface** - Token swapping with slippage settings and price impact display
- **Liquidity Pools** - Add/remove liquidity and track positions
- **Yield Farms** - Stake LP tokens for high APR rewards
- **Staking Pools** - Stake tokens for passive income with various lock periods
- **Token Explorer** - Browse and search all available tokens
- **Portfolio Tracker** - Track holdings, P&L, and transaction history

### 📈 Charts & Analytics
- Interactive TradingView-style price charts
- Multiple timeframes: 1H, 24H, 7D, 30D, 1Y, All
- Platform analytics with key metrics
- Historical price data visualization

### 🎨 Design
- Ultra-modern glassmorphism UI with subtle gradients
- Dark/Light mode with smooth transitions
- Responsive mobile-first layout
- Premium typography with Inter & JetBrains Mono
- Smooth Framer Motion animations
- Loading skeletons and shimmer effects

### 🔒 Token Page
- Dedicated token detail page with live stats
- ICE token listing with buy/sell interface
- Token information, contract address, social links

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type-safe code |
| **Tailwind CSS** | Utility-first styling |
| **shadcn/ui** | Accessible UI primitives |
| **Framer Motion** | Smooth animations |
| **Recharts** | Interactive charts |
| **Radix UI** | Headless UI components |
| **Lucide React** | Icon library |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx            # Homepage
│   ├── swap/               # Swap interface
│   ├── liquidity/          # Liquidity management
│   ├── farms/              # Yield farms
│   ├── staking/            # Staking pools
│   ├── analytics/          # Platform analytics
│   ├── portfolio/          # Portfolio tracker
│   └── tokens/             # Token explorer & ICE detail
├── components/
│   ├── ui/                 # shadcn UI components
│   ├── layout/             # Header, footer, theme toggle
│   ├── home/               # Homepage sections
│   ├── shared/             # GlassCard, Skeleton, ConnectWallet
│   └── charts/             # Price chart component
├── hooks/                  # Custom React hooks
└── lib/                    # Utilities, types, API, constants
```

## Getting Started

### Prerequisites

- Node.js 18.17+
- npm (or yarn/pnpm)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/nexus-swap.git
cd nexus-swap
```

2. Install dependencies:
```bash
npm install
```

3. Copy the environment variables:
```bash
cp .env.local.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file with the following:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=NexusSwap
NEXT_PUBLIC_COINGECKO_API_KEY=
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=
```

- `NEXT_PUBLIC_COINGECKO_API_KEY` - Optional. API key for higher rate limits.
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` - Required for WalletConnect integration. Get one at [WalletConnect Cloud](https://cloud.walletconnect.com).

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to a GitHub repository.

2. Go to [Vercel](https://vercel.com) and import your repository.

3. Configure environment variables in Vercel dashboard:
   - Add `NEXT_PUBLIC_APP_URL` set to your production URL
   - Add any API keys you have

4. Deploy! Vercel will automatically detect Next.js and build the project.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourusername%2Fnexus-swap)

### Manual Build

```bash
npm run build
npm start
```

## API Endpoints Used

- **CoinGecko API** - Token prices, market data, trending, charts
  - `https://api.coingecko.com/api/v3/coins/markets`
  - `https://api.coingecko.com/api/v3/search/trending`
  - `https://api.coingecko.com/api/v3/global`
  - `https://api.coingecko.com/api/v3/coins/{id}/market_chart`

- **DexScreener API** - DEX pair data (fallback)
  - `https://api.dexscreener.com/latest/dex/search`
  - `https://api.dexscreener.com/latest/dex/tokens/{address}`

## License

This project is provided for educational purposes. All trademarks and logos belong to their respective owners.

## Disclaimer

This is a frontend implementation for demonstration purposes. Smart contracts, real wallet connections, and actual blockchain transactions are not included. Always audit and verify any DeFi application before use.
