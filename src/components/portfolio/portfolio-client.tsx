"use client";

import { useMemo, useState } from "react";
import { AllocationPie, PerformanceLine } from "@/components/charts/portfolio-charts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/state";
import { useToast } from "@/components/layout/toast-provider";
import { buyStock, calculatePortfolioValue, calculateUnrealizedGain, createInitialPortfolio, formatCurrency, formatPercent, sellStock, simulateScenario } from "@/lib/market/calculations";
import { quotes } from "@/lib/market/mock-data";
import type { PortfolioState } from "@/lib/market/types";
import { readLocal, writeLocal } from "@/lib/storage/local-store";

const key = "marketpulse.portfolio";
const quoteMap = Object.fromEntries(quotes.map((quote) => [quote.symbol, quote]));

export function PortfolioClient() {
  const [portfolio, setPortfolio] = useState<PortfolioState>(() => readLocal(key, createInitialPortfolio()));
  const [symbol, setSymbol] = useState("AAPL");
  const [quantity, setQuantity] = useState(5);
  const [scenario, setScenario] = useState(-10);
  const toast = useToast();
  const value = calculatePortfolioValue(portfolio, quoteMap);
  const allocation = portfolio.holdings.map((holding) => ({ name: holding.symbol, value: holding.quantity * (quoteMap[holding.symbol]?.price ?? holding.averageCost) }));
  const scenarioResult = simulateScenario(portfolio, quoteMap, scenario);
  const performance = useMemo(() => Array.from({ length: 18 }).map((_, index) => ({ date: `${index + 1}`, value: value * (0.96 + index * 0.003 + Math.sin(index / 2) * 0.01) })), [value]);

  function persist(next: PortfolioState) {
    setPortfolio(next);
    writeLocal(key, next);
  }

  function trade(side: "BUY" | "SELL") {
    try {
      const quote = quoteMap[symbol];
      persist(side === "BUY" ? buyStock(portfolio, quote, quantity) : sellStock(portfolio, quote, quantity));
      toast({ title: `${side === "BUY" ? "Bought" : "Sold"} ${quantity} ${symbol}` });
    } catch (error) {
      toast({ title: "Trade rejected", description: error instanceof Error ? error.message : "Invalid trade." });
    }
  }

  return (
    <div className="space-y-5">
      <section className="grid gap-4 md:grid-cols-3">
        <Card><div className="text-sm text-slate-500">Total value</div><div className="mt-2 text-3xl font-bold">{formatCurrency(value)}</div></Card>
        <Card><div className="text-sm text-slate-500">Virtual cash</div><div className="mt-2 text-3xl font-bold">{formatCurrency(portfolio.cash)}</div></Card>
        <Card><div className="text-sm text-slate-500">Holdings</div><div className="mt-2 text-3xl font-bold">{portfolio.holdings.length}</div></Card>
      </section>

      <Card>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
          <label className="text-sm">Ticker<select value={symbol} onChange={(event) => setSymbol(event.target.value)} className="mt-1 block rounded-md border border-white/10 bg-slate-900 px-3 py-2">{quotes.map((quote) => <option key={quote.symbol}>{quote.symbol}</option>)}</select></label>
          <label className="text-sm">Quantity<input type="number" min={1} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} className="mt-1 block w-32 rounded-md border border-white/10 bg-white/10 px-3 py-2" /></label>
          <Button onClick={() => trade("BUY")}>Mock Buy</Button>
          <Button onClick={() => trade("SELL")} className="bg-red-400 text-white hover:bg-red-300">Mock Sell</Button>
        </div>
      </Card>

      <section className="grid gap-4 lg:grid-cols-[1.3fr_.8fr]">
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Holdings</h2>
          {portfolio.holdings.length ? (
            <div className="overflow-auto">
              <table className="w-full min-w-[680px] text-sm">
                <thead className="text-left text-xs uppercase text-slate-500"><tr><th className="p-2">Symbol</th><th className="p-2">Qty</th><th className="p-2">Avg cost</th><th className="p-2">Market value</th><th className="p-2">Unrealized</th><th className="p-2">Sector</th></tr></thead>
                <tbody>{portfolio.holdings.map((holding) => {
                  const quote = quoteMap[holding.symbol];
                  const gain = calculateUnrealizedGain(holding, quote);
                  return <tr key={holding.symbol} className="border-t border-white/10"><td className="p-2 font-semibold">{holding.symbol}</td><td className="p-2">{holding.quantity}</td><td className="p-2">{formatCurrency(holding.averageCost)}</td><td className="p-2">{formatCurrency(holding.quantity * quote.price)}</td><td className={`p-2 ${gain.value >= 0 ? "text-teal-300" : "text-red-300"}`}>{formatCurrency(gain.value)} ({formatPercent(gain.percent)})</td><td className="p-2">{holding.sector}</td></tr>;
                })}</tbody>
              </table>
            </div>
          ) : <EmptyState title="No holdings yet" description="Run a mock buy to start tracking allocation, performance, and transaction history." />}
        </Card>
        <Card><h2 className="mb-2 text-lg font-semibold">Ticker Allocation</h2><AllocationPie data={allocation.length ? allocation : [{ name: "Cash", value: portfolio.cash }]} /></Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card><h2 className="mb-4 text-lg font-semibold">Performance Simulation</h2><PerformanceLine data={performance} /></Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Scenario Simulator</h2>
          <input type="range" min={-30} max={30} value={scenario} onChange={(event) => setScenario(Number(event.target.value))} className="w-full" />
          <div className="mt-4 text-2xl font-bold">{scenario > 0 ? "+" : ""}{scenario}% move</div>
          <p className="mt-2 text-sm text-slate-500">Simulated portfolio value: {formatCurrency(scenarioResult.simulated)} ({formatCurrency(scenarioResult.delta)} vs baseline)</p>
          <p className="mt-4 text-sm text-slate-500">Insight: {portfolio.holdings.filter((holding) => holding.sector === "Technology").length > portfolio.holdings.length / 2 ? "Your portfolio is heavily weighted toward technology." : "Allocation is diversified across the current holdings."}</p>
        </Card>
      </section>

      <Card>
        <h2 className="mb-4 text-lg font-semibold">Transaction History</h2>
        <div className="space-y-2">{portfolio.transactions.length ? portfolio.transactions.map((tx) => <div key={tx.id} className="flex items-center justify-between rounded-md border border-white/10 p-3 text-sm"><span>{tx.side} {tx.quantity} {tx.symbol}</span><span>{formatCurrency(tx.price)} · {new Date(tx.date).toLocaleString()}</span></div>) : <p className="text-sm text-slate-500">No transactions yet.</p>}</div>
      </Card>
    </div>
  );
}
