import { generateHistory, marketOverview, news, profiles, quotes } from "./mock-data";
import type { ChartRange, MarketNews, Quote } from "./types";

const provider = process.env.MARKET_DATA_PROVIDER ?? "mock";

export class MarketDataError extends Error {
  constructor(
    message: string,
    public code: "MISSING_API_KEY" | "RATE_LIMIT" | "INVALID_TICKER" | "NETWORK" | "UNKNOWN" = "UNKNOWN",
  ) {
    super(message);
  }
}

export async function getQuote(symbol: string) {
  const quote = findQuote(symbol);
  if (!quote) throw new MarketDataError(`Unknown ticker: ${symbol}`, "INVALID_TICKER");
  return quote;
}

export async function getHistoricalPrices(symbol: string, range: ChartRange = "1M") {
  const quote = await getQuote(symbol);
  return generateHistory(quote.symbol, range);
}

export async function getMarketOverview() {
  return {
    ...marketOverview,
    provider,
  };
}

export async function getTrendingTickers() {
  return [...quotes].sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent)).slice(0, 6);
}

export async function getCompanyProfile(symbol: string) {
  const profile = profiles.find((item) => item.symbol.toLowerCase() === symbol.toLowerCase());
  if (!profile) throw new MarketDataError(`Unknown ticker: ${symbol}`, "INVALID_TICKER");
  return profile;
}

export async function getMarketNews(symbol?: string): Promise<MarketNews[]> {
  if (!symbol) return news;
  return news.filter((item) => item.symbols.includes(symbol.toUpperCase()));
}

export async function searchTickers(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return quotes.slice(0, 6);
  return quotes.filter((quote) => quote.symbol.toLowerCase().includes(normalized) || quote.name.toLowerCase().includes(normalized)).slice(0, 8);
}

export async function getAllQuotes() {
  return quotes;
}

export async function getGainersLosers() {
  const sorted = [...quotes].sort((a, b) => b.changePercent - a.changePercent);
  return {
    gainers: sorted.slice(0, 4),
    losers: sorted.slice(-4).reverse(),
  };
}

export function getProviderStatus() {
  const hasAnyKey = Boolean(process.env.ALPHA_VANTAGE_API_KEY || process.env.FINNHUB_API_KEY || process.env.POLYGON_API_KEY);
  return {
    provider,
    mode: hasAnyKey ? "ready-for-live-provider" : "mock-fallback",
    message: hasAnyKey ? "API key detected. Swap provider adapter in service.ts." : "No market API key detected. Using realistic mock data.",
  };
}

function findQuote(symbol: string): Quote | undefined {
  return quotes.find((quote) => quote.symbol.toLowerCase() === symbol.toLowerCase());
}
