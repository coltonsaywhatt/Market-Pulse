import { describe, expect, it } from "vitest";
import { addToWatchlist, removeFromWatchlist } from "@/lib/storage/watchlist";
import { buyStock, calculateRiskScore, createInitialPortfolio, sellStock } from "@/lib/market/calculations";
import { quotes } from "@/lib/market/mock-data";

describe("risk score", () => {
  it("returns a bounded score", () => {
    const score = calculateRiskScore(quotes.find((quote) => quote.symbol === "TSLA")!);
    expect(score).toBeGreaterThanOrEqual(5);
    expect(score).toBeLessThanOrEqual(100);
  });
});

describe("portfolio calculations", () => {
  it("buys and sells shares while updating cash and holdings", () => {
    const quote = quotes[0];
    const bought = buyStock(createInitialPortfolio(), quote, 2);
    expect(bought.holdings[0].quantity).toBe(2);
    expect(bought.cash).toBeCloseTo(100000 - quote.price * 2);

    const sold = sellStock(bought, quote, 1);
    expect(sold.holdings[0].quantity).toBe(1);
    expect(sold.transactions).toHaveLength(2);
  });

  it("rejects insufficient funds", () => {
    expect(() => buyStock(createInitialPortfolio(), quotes.find((quote) => quote.symbol === "LLY")!, 1000)).toThrow("Insufficient");
  });
});

describe("watchlist utilities", () => {
  it("adds unique uppercase symbols and removes them", () => {
    const added = addToWatchlist(["AAPL"], "aapl");
    expect(added).toEqual(["AAPL"]);
    expect(removeFromWatchlist(added, "AAPL")).toEqual([]);
  });
});
