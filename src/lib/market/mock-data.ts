import type { CompanyProfile, HistoricalPoint, MarketNews, MarketOverview, Quote } from "./types";

const now = new Date("2026-05-05T14:30:00-04:00").toISOString();

export const quotes: Quote[] = [
  { symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ", sector: "Technology", price: 214.38, change: 2.72, changePercent: 1.29, afterHours: 214.91, marketCap: 3280000000000, peRatio: 32.4, eps: 6.61, dividendYield: 0.45, week52High: 237.49, week52Low: 164.08, volume: 64200000, avgVolume: 52000000, beta: 1.18 },
  { symbol: "MSFT", name: "Microsoft Corporation", exchange: "NASDAQ", sector: "Technology", price: 486.22, change: 5.41, changePercent: 1.13, afterHours: 487.01, marketCap: 3610000000000, peRatio: 36.9, eps: 13.17, dividendYield: 0.66, week52High: 499.32, week52Low: 388.03, volume: 28400000, avgVolume: 24600000, beta: 0.96 },
  { symbol: "NVDA", name: "NVIDIA Corporation", exchange: "NASDAQ", sector: "Technology", price: 136.58, change: 4.86, changePercent: 3.69, afterHours: 137.2, marketCap: 3350000000000, peRatio: 48.6, eps: 2.81, dividendYield: 0.03, week52High: 153.13, week52Low: 86.62, volume: 211000000, avgVolume: 178000000, beta: 1.82 },
  { symbol: "AMZN", name: "Amazon.com Inc.", exchange: "NASDAQ", sector: "Consumer Cyclical", price: 221.47, change: -1.91, changePercent: -0.86, afterHours: 221.15, marketCap: 2340000000000, peRatio: 39.1, eps: 5.66, dividendYield: 0, week52High: 242.52, week52Low: 161.38, volume: 42100000, avgVolume: 37400000, beta: 1.31 },
  { symbol: "GOOGL", name: "Alphabet Inc.", exchange: "NASDAQ", sector: "Communication Services", price: 183.62, change: 0.91, changePercent: 0.5, afterHours: 183.84, marketCap: 2240000000000, peRatio: 23.7, eps: 7.74, dividendYield: 0.43, week52High: 207.05, week52Low: 138.81, volume: 30800000, avgVolume: 29500000, beta: 1.04 },
  { symbol: "TSLA", name: "Tesla Inc.", exchange: "NASDAQ", sector: "Consumer Cyclical", price: 282.44, change: -9.18, changePercent: -3.15, afterHours: 280.9, marketCap: 902000000000, peRatio: 77.2, eps: 3.66, dividendYield: 0, week52High: 488.54, week52Low: 167.41, volume: 126000000, avgVolume: 98400000, beta: 2.05 },
  { symbol: "JPM", name: "JPMorgan Chase & Co.", exchange: "NYSE", sector: "Financial Services", price: 247.76, change: 1.12, changePercent: 0.45, afterHours: 247.61, marketCap: 684000000000, peRatio: 13.8, eps: 17.94, dividendYield: 2.07, week52High: 274.88, week52Low: 189.22, volume: 10200000, avgVolume: 11800000, beta: 1.09 },
  { symbol: "LLY", name: "Eli Lilly and Company", exchange: "NYSE", sector: "Healthcare", price: 896.14, change: 13.65, changePercent: 1.55, afterHours: 898.05, marketCap: 851000000000, peRatio: 62.5, eps: 14.34, dividendYield: 0.59, week52High: 972.53, week52Low: 712.61, volume: 3410000, avgVolume: 3650000, beta: 0.41 },
  { symbol: "XOM", name: "Exxon Mobil Corporation", exchange: "NYSE", sector: "Energy", price: 118.8, change: -0.43, changePercent: -0.36, afterHours: 118.66, marketCap: 523000000000, peRatio: 14.6, eps: 8.14, dividendYield: 3.18, week52High: 126.34, week52Low: 102.61, volume: 15100000, avgVolume: 16800000, beta: 0.72 },
  { symbol: "V", name: "Visa Inc.", exchange: "NYSE", sector: "Financial Services", price: 335.41, change: 2.04, changePercent: 0.61, afterHours: 335.8, marketCap: 653000000000, peRatio: 31.1, eps: 10.78, dividendYield: 0.68, week52High: 366.54, week52Low: 252.7, volume: 6980000, avgVolume: 7450000, beta: 0.91 },
];

export const profiles: CompanyProfile[] = quotes.map((quote) => ({
  symbol: quote.symbol,
  name: quote.name,
  exchange: quote.exchange,
  sector: quote.sector,
  industry: quote.sector === "Technology" ? "Software and Platforms" : quote.sector,
  description: `${quote.name} is a large-cap ${quote.sector.toLowerCase()} company tracked in MarketPulse Pro with realistic mock market data for portfolio workflows.`,
  ceo: quote.symbol === "AAPL" ? "Tim Cook" : quote.symbol === "MSFT" ? "Satya Nadella" : "Executive Team",
  employees: quote.symbol === "AMZN" ? 1525000 : 164000,
  headquarters: quote.symbol === "JPM" ? "New York, NY" : "United States",
}));

export const marketOverview: MarketOverview = {
  indexes: [
    { symbol: "SPX", name: "S&P 500", price: 6128.34, change: 42.18, changePercent: 0.69 },
    { symbol: "IXIC", name: "NASDAQ", price: 19842.78, change: 181.33, changePercent: 0.92 },
    { symbol: "DJI", name: "Dow", price: 42110.16, change: -52.7, changePercent: -0.13 },
    { symbol: "RUT", name: "Russell 2000", price: 2284.92, change: 18.43, changePercent: 0.81 },
  ],
  sectors: [
    { sector: "Technology", changePercent: 1.62, breadth: 72 },
    { sector: "Healthcare", changePercent: 0.74, breadth: 58 },
    { sector: "Financial Services", changePercent: 0.38, breadth: 54 },
    { sector: "Energy", changePercent: -0.41, breadth: 39 },
    { sector: "Consumer Cyclical", changePercent: -0.92, breadth: 34 },
    { sector: "Communication Services", changePercent: 0.48, breadth: 61 },
  ],
  mood: "Bullish",
  lastUpdated: now,
};

export const news: MarketNews[] = [
  { id: "n1", headline: "Mega-cap technology leads as traders rotate back into AI infrastructure", summary: "Chipmakers and platform companies outperformed while defensive sectors lagged into the afternoon session.", source: "MarketWire", date: now, symbols: ["NVDA", "MSFT", "AAPL"], sentiment: "Positive" },
  { id: "n2", headline: "Consumer discretionary names mixed after cautious retail spending read", summary: "Analysts pointed to selective demand and tighter margins across growth-oriented consumer names.", source: "Street Ledger", date: "2026-05-05T12:05:00-04:00", symbols: ["AMZN", "TSLA"], sentiment: "Neutral" },
  { id: "n3", headline: "Banks edge higher as yield curve steepens and credit worries fade", summary: "Large financial institutions saw modest inflows after macro data reduced near-term recession concerns.", source: "Capital Desk", date: "2026-05-05T10:40:00-04:00", symbols: ["JPM", "V"], sentiment: "Positive" },
  { id: "n4", headline: "Energy sector trails broader market as crude retreats from recent highs", summary: "Integrated producers slipped as traders priced in a less constrained supply outlook.", source: "Commodities Now", date: "2026-05-04T16:20:00-04:00", symbols: ["XOM"], sentiment: "Negative" },
  { id: "n5", headline: "Healthcare leaders gain on resilient earnings expectations", summary: "Large pharmaceutical names benefited from durable growth assumptions and lower beta positioning.", source: "BioMarket Daily", date: "2026-05-04T11:18:00-04:00", symbols: ["LLY"], sentiment: "Positive" },
];

export function generateHistory(symbol: string, range: string): HistoricalPoint[] {
  const quote = quotes.find((item) => item.symbol === symbol) ?? quotes[0];
  const count = range === "1D" ? 32 : range === "5D" ? 40 : range === "1M" ? 30 : range === "6M" ? 80 : range === "YTD" ? 96 : range === "1Y" ? 120 : 180;
  const volatility = Math.max(0.6, quote.beta) * (range === "1D" ? 0.5 : 1.4);
  let price = quote.price * (1 - quote.changePercent / 100 - count * 0.0009);
  const rows: HistoricalPoint[] = [];

  for (let i = 0; i < count; i += 1) {
    const wave = Math.sin(i / 5 + quote.symbol.charCodeAt(0)) * volatility;
    const drift = (quote.changePercent / 100) * (i / count) * quote.price;
    price = Math.max(5, price + wave * 0.22 + drift * 0.04);
    const movingAverage = rows.length < 5 ? price : rows.slice(-5).reduce((sum, point) => sum + point.price, 0) / 5;
    rows.push({
      date: new Date(Date.now() - (count - i) * 86400000).toISOString(),
      price: Number(price.toFixed(2)),
      movingAverage: Number(movingAverage.toFixed(2)),
      volume: Math.round(quote.avgVolume * (0.75 + Math.abs(Math.sin(i / 4)) * 0.7)),
    });
  }

  rows[rows.length - 1] = { ...rows[rows.length - 1], price: quote.price };
  return rows;
}
