"use client";

import { Plus, ShoppingCart } from "lucide-react";
import { useMemo, useState } from "react";
import { StockChart } from "@/components/charts/stock-chart";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/layout/toast-provider";
import { buyStock, calculateRiskScore, formatCurrency, formatPercent, generateInsight } from "@/lib/market/calculations";
import { generateHistory, quotes } from "@/lib/market/mock-data";
import type { ChartRange, MarketNews, PortfolioState, Quote } from "@/lib/market/types";
import { createInitialPortfolio } from "@/lib/market/calculations";
import { readLocal, writeLocal } from "@/lib/storage/local-store";
import { addToWatchlist, WATCHLIST_KEY } from "@/lib/storage/watchlist";
import { RiskMeter } from "./risk-meter";

const ranges: ChartRange[] = ["1D", "5D", "1M", "6M", "YTD", "1Y", "5Y"];

export function StockDetailClient({ quote, news }: { quote: Quote; news: MarketNews[] }) {
  const [range, setRange] = useState<ChartRange>("1M");
  const [quantity, setQuantity] = useState(1);
  const [compareSymbols, setCompareSymbols] = useState<string[]>([]);
  const toast = useToast();
  const data = useMemo(() => generateHistory(quote.symbol, range), [quote.symbol, range]);
  const compare = useMemo(() => compareSymbols.map((symbol) => ({ quote: quotes.find((item) => item.symbol === symbol)!, data: generateHistory(symbol, range) })).filter((item) => item.quote), [compareSymbols, range]);
  const rating = quote.changePercent > 1 ? "Buy" : quote.changePercent < -1 ? "Hold" : "Strong Buy";

  function addWatchlist() {
    const current = readLocal<string[]>(WATCHLIST_KEY, ["AAPL", "MSFT", "NVDA"]);
    writeLocal(WATCHLIST_KEY, addToWatchlist(current, quote.symbol));
    toast({ title: `${quote.symbol} added to watchlist`, description: "Saved locally in this browser." });
  }

  function trade(side: "BUY" | "SELL") {
    try {
      const state = readLocal<PortfolioState>("marketpulse.portfolio", createInitialPortfolio());
      if (side === "BUY") {
        writeLocal("marketpulse.portfolio", buyStock(state, quote, quantity));
        toast({ title: `Bought ${quantity} ${quote.symbol}`, description: "Mock trade added to portfolio simulator." });
      } else {
        toast({ title: "Sell from Portfolio", description: "Use the simulator holdings table to validate owned shares before selling." });
      }
    } catch (error) {
      toast({ title: "Trade rejected", description: error instanceof Error ? error.message : "Invalid trade." });
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div>
            <div className="text-sm text-slate-500 dark:text-slate-400">{quote.exchange} · {quote.sector}</div>
            <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{quote.name}</h1>
            <div className="mt-3 flex flex-wrap items-end gap-4">
              <div className="text-4xl font-bold">{formatCurrency(quote.price)}</div>
              <div className={quote.changePercent >= 0 ? "text-teal-300" : "text-red-300"}>{formatCurrency(quote.change)} ({formatPercent(quote.changePercent)})</div>
              <div className="text-sm text-slate-500">After-hours {formatCurrency(quote.afterHours ?? quote.price)}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={addWatchlist}><Plus className="h-4 w-4" /> Watchlist</Button>
            <input aria-label="Trade quantity" className="w-24 rounded-md border border-white/10 bg-white/10 px-3 py-2" type="number" min={1} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} />
            <Button onClick={() => trade("BUY")}><ShoppingCart className="h-4 w-4" /> Buy</Button>
            <Button onClick={() => trade("SELL")} className="bg-red-400 text-white hover:bg-red-300">Sell</Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">{ranges.map((item) => <button key={item} onClick={() => setRange(item)} className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${range === item ? "border-teal-300 bg-teal-300 text-slate-950" : "border-white/10 bg-white/5"}`}>{item}</button>)}</div>
          <div className="flex flex-wrap gap-2">
            {quotes.filter((item) => item.symbol !== quote.symbol).slice(0, 5).map((item) => (
              <button key={item.symbol} onClick={() => setCompareSymbols((current) => current.includes(item.symbol) ? current.filter((symbol) => symbol !== item.symbol) : current.length < 3 ? [...current, item.symbol] : current)} className={`rounded-md border px-3 py-1.5 text-xs ${compareSymbols.includes(item.symbol) ? "border-blue-300 bg-blue-300 text-slate-950" : "border-white/10 bg-white/5"}`}>
                Compare {item.symbol}
              </button>
            ))}
          </div>
        </div>
        <StockChart data={data} compare={compare} />
      </Card>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Market cap", formatCurrency(quote.marketCap, true)],
          ["P/E ratio", quote.peRatio.toFixed(1)],
          ["EPS", formatCurrency(quote.eps)],
          ["Dividend yield", `${quote.dividendYield}%`],
          ["52w high", formatCurrency(quote.week52High)],
          ["52w low", formatCurrency(quote.week52Low)],
          ["Volume", quote.volume.toLocaleString()],
          ["Avg volume", quote.avgVolume.toLocaleString()],
        ].map(([label, value]) => <Card key={label} className="p-4"><div className="text-xs uppercase text-slate-500">{label}</div><div className="mt-2 text-xl font-semibold">{value}</div></Card>)}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card>
          <h2 className="mb-3 text-lg font-semibold">AI-style Insight</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{generateInsight(quote)}</p>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Analyst Rating</h2>
          <div className="text-3xl font-bold">{rating}</div>
          <p className="mt-2 text-sm text-slate-500">Consensus target {formatCurrency(quote.price * 1.12)} · 12.0% modeled upside</p>
        </Card>
        <Card>
          <RiskMeter score={calculateRiskScore(quote)} />
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Related Stocks</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {quotes.filter((item) => item.sector === quote.sector && item.symbol !== quote.symbol).slice(0, 4).map((item) => <a key={item.symbol} href={`/stock/${item.symbol}`} className="rounded-md border border-white/10 p-3 hover:bg-white/10"><div className="font-semibold">{item.symbol}</div><div className="text-sm text-slate-500">{item.name}</div></a>)}
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Recent News</h2>
          <div className="space-y-3">{news.length ? news.map((item) => <div key={item.id} className="rounded-md border border-white/10 p-3 text-sm">{item.headline}</div>) : <p className="text-sm text-slate-500">No symbol-specific news in mock data.</p>}</div>
        </Card>
      </section>
    </div>
  );
}
