import type { Holding, PortfolioState, Quote, Transaction } from "./types";

export const STARTING_CASH = 100000;

export function formatCurrency(value: number, compact = false) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: compact ? 2 : 2,
  }).format(value);
}

export function formatPercent(value: number) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function calculateRiskScore(quote: Quote) {
  const volatility = Math.min(45, Math.abs(quote.changePercent) * 6);
  const beta = Math.min(35, quote.beta * 14);
  const rangePosition = ((quote.price - quote.week52Low) / (quote.week52High - quote.week52Low)) * 20;
  return Math.round(Math.max(5, Math.min(100, volatility + beta + rangePosition)));
}

export function generateInsight(quote: Quote) {
  const rangePosition = (quote.price - quote.week52Low) / (quote.week52High - quote.week52Low);
  const volumeDelta = ((quote.volume - quote.avgVolume) / quote.avgVolume) * 100;

  if (rangePosition > 0.82) return `${quote.symbol} is trading near its 52-week high with momentum still constructive.`;
  if (rangePosition < 0.22) return `${quote.symbol} is close to its 52-week low, which may signal elevated risk or potential mean reversion.`;
  if (volumeDelta > 25) return `${quote.symbol} volume is ${Math.round(volumeDelta)}% above average, suggesting unusually active positioning.`;
  if (quote.beta > 1.6) return `${quote.symbol} carries high beta, so position sizing matters in volatile markets.`;
  return `${quote.symbol} is trading in the middle of its annual range with a balanced risk profile.`;
}

export function createInitialPortfolio(): PortfolioState {
  return { cash: STARTING_CASH, holdings: [], transactions: [] };
}

export function buyStock(state: PortfolioState, quote: Quote, quantity: number): PortfolioState {
  if (!Number.isFinite(quantity) || quantity <= 0) throw new Error("Enter a valid quantity.");
  const cost = quantity * quote.price;
  if (cost > state.cash) throw new Error("Insufficient virtual cash for this trade.");
  const existing = state.holdings.find((holding) => holding.symbol === quote.symbol);
  const holdings = existing
    ? state.holdings.map((holding) =>
        holding.symbol === quote.symbol
          ? {
              ...holding,
              quantity: holding.quantity + quantity,
              averageCost: (holding.averageCost * holding.quantity + cost) / (holding.quantity + quantity),
            }
          : holding,
      )
    : [...state.holdings, { symbol: quote.symbol, quantity, averageCost: quote.price, sector: quote.sector }];

  return {
    cash: state.cash - cost,
    holdings,
    transactions: [createTransaction(quote.symbol, "BUY", quantity, quote.price), ...state.transactions],
  };
}

export function sellStock(state: PortfolioState, quote: Quote, quantity: number): PortfolioState {
  if (!Number.isFinite(quantity) || quantity <= 0) throw new Error("Enter a valid quantity.");
  const existing = state.holdings.find((holding) => holding.symbol === quote.symbol);
  if (!existing || existing.quantity < quantity) throw new Error("You do not own enough shares to sell.");
  const nextQuantity = existing.quantity - quantity;

  return {
    cash: state.cash + quantity * quote.price,
    holdings: state.holdings
      .map((holding) => (holding.symbol === quote.symbol ? { ...holding, quantity: nextQuantity } : holding))
      .filter((holding) => holding.quantity > 0),
    transactions: [createTransaction(quote.symbol, "SELL", quantity, quote.price), ...state.transactions],
  };
}

export function calculatePortfolioValue(state: PortfolioState, quoteMap: Record<string, Quote>) {
  const holdingsValue = state.holdings.reduce((sum, holding) => sum + holding.quantity * (quoteMap[holding.symbol]?.price ?? holding.averageCost), 0);
  return state.cash + holdingsValue;
}

export function calculateUnrealizedGain(holding: Holding, quote: Quote) {
  const marketValue = holding.quantity * quote.price;
  const costBasis = holding.quantity * holding.averageCost;
  return {
    value: marketValue - costBasis,
    percent: costBasis === 0 ? 0 : ((marketValue - costBasis) / costBasis) * 100,
  };
}

export function simulateScenario(state: PortfolioState, quoteMap: Record<string, Quote>, percentMove: number) {
  const baseline = calculatePortfolioValue(state, quoteMap);
  const adjustedHoldings = state.holdings.reduce((sum, holding) => {
    const price = quoteMap[holding.symbol]?.price ?? holding.averageCost;
    return sum + holding.quantity * price * (1 + percentMove / 100);
  }, 0);
  return {
    baseline,
    simulated: state.cash + adjustedHoldings,
    delta: state.cash + adjustedHoldings - baseline,
  };
}

function createTransaction(symbol: string, side: Transaction["side"], quantity: number, price: number): Transaction {
  return {
    id: `${side}-${symbol}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    symbol,
    side,
    quantity,
    price,
    date: new Date().toISOString(),
  };
}
