# MarketPulse Pro

MarketPulse Pro is a premium stock market dashboard built with Next.js App Router, TypeScript, Tailwind CSS, shadcn-style UI primitives, Recharts, Framer Motion, and a clean market data abstraction.

## Screenshots

Add screenshots here after running locally:

- Dashboard: `public/screenshots/dashboard.png`
- Stock detail: `public/screenshots/stock-detail.png`
- Portfolio simulator: `public/screenshots/portfolio.png`

## Features

- Data-rich market dashboard with major indexes, market mood, trending tickers, movers, sector performance, news preview, and interactive charts
- Stock detail pages with company profile, quote stats, time ranges, moving average overlay, volume bars, comparison mode, analyst card, insight summary, and risk score
- Local watchlist with add/remove, sorting, sector filters, and sparklines
- Portfolio simulator with $100,000 virtual cash, buy/sell validation, holdings, average cost, unrealized P/L, allocation pie, performance simulation, scenario modeling, and transactions
- News and sentiment page with ticker and sentiment filters
- Settings panel for theme, compact mode, chart animation preference, defaults, and local reset
- About/case study page explaining product thinking, architecture, UX decisions, and future work
- Cmd+K/Ctrl+K command palette, toast notifications, responsive sidebar and mobile bottom nav

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn-style component primitives
- Recharts
- Framer Motion
- Radix UI primitives
- Local storage persistence with a swappable DB boundary
- Vitest

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy the example file:

```bash
cp .env.local.example .env.local
```

The app works without API keys using mock data. Optional variables:

```bash
MARKET_DATA_PROVIDER=mock
ALPHA_VANTAGE_API_KEY=
FINNHUB_API_KEY=
POLYGON_API_KEY=
```

## API Provider Notes

All market access goes through `src/lib/market/service.ts` and Next.js API routes under `src/app/api/market/[...endpoint]/route.ts`. Client components do not read API keys. To add a live provider, implement an adapter behind functions like `getQuote`, `getHistoricalPrices`, `getMarketOverview`, and `getMarketNews`.

## Mock Data Fallback

When no provider key exists, MarketPulse Pro uses realistic mock quotes, histories, sector performance, analyst-style summaries, and news in `src/lib/market/mock-data.ts`. This keeps the product fully usable in demos and offline reviews.

## Folder Structure

```text
src/app                 App Router pages and API routes
src/components/charts   Recharts visualizations
src/components/layout   App shell, nav, command palette, toasts
src/components/market   Market UI, search, stock detail, watchlist, news
src/components/portfolio Portfolio simulator UI
src/components/ui       Shared shadcn-style primitives and states
src/lib/market          Types, services, mock data, calculations
src/lib/storage         Local persistence helpers
src/test                Vitest utility tests
```

## Validation

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Future Improvements

- Live WebSocket quotes and delayed quote fallback
- Supabase authentication, saved watchlists, and synced portfolio state
- Price alerts and earnings calendar
- Broker sandbox integrations
- More advanced factor, beta, and drawdown analytics
