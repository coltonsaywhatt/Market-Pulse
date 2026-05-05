export type ChartRange = "1D" | "5D" | "1M" | "6M" | "YTD" | "1Y" | "5Y";
export type Sentiment = "Positive" | "Neutral" | "Negative";
export type MarketMood = "Bullish" | "Neutral" | "Bearish";

export interface Quote {
  symbol: string;
  name: string;
  exchange: string;
  sector: string;
  price: number;
  change: number;
  changePercent: number;
  afterHours?: number;
  marketCap: number;
  peRatio: number;
  eps: number;
  dividendYield: number;
  week52High: number;
  week52Low: number;
  volume: number;
  avgVolume: number;
  beta: number;
}

export interface HistoricalPoint {
  date: string;
  price: number;
  volume: number;
  movingAverage: number;
}

export interface CompanyProfile {
  symbol: string;
  name: string;
  exchange: string;
  sector: string;
  industry: string;
  description: string;
  ceo: string;
  employees: number;
  headquarters: string;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface SectorPerformance {
  sector: string;
  changePercent: number;
  breadth: number;
}

export interface MarketOverview {
  indexes: MarketIndex[];
  sectors: SectorPerformance[];
  mood: MarketMood;
  lastUpdated: string;
}

export interface MarketNews {
  id: string;
  headline: string;
  summary: string;
  source: string;
  date: string;
  symbols: string[];
  sentiment: Sentiment;
}

export interface AnalystRating {
  rating: "Strong Buy" | "Buy" | "Hold" | "Sell";
  targetPrice: number;
  upsidePercent: number;
  consensus: number;
}

export interface Holding {
  symbol: string;
  quantity: number;
  averageCost: number;
  sector: string;
}

export interface Transaction {
  id: string;
  symbol: string;
  side: "BUY" | "SELL";
  quantity: number;
  price: number;
  date: string;
}

export interface PortfolioState {
  cash: number;
  holdings: Holding[];
  transactions: Transaction[];
}
