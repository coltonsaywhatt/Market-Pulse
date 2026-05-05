"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { MiniSparkline } from "@/components/charts/stock-chart";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/state";
import { useToast } from "@/components/layout/toast-provider";
import { formatCurrency, formatPercent } from "@/lib/market/calculations";
import { generateHistory, quotes } from "@/lib/market/mock-data";
import { readLocal, writeLocal } from "@/lib/storage/local-store";
import { addToWatchlist, removeFromWatchlist, WATCHLIST_KEY } from "@/lib/storage/watchlist";

type SortKey = "symbol" | "price" | "change" | "marketCap";

export function WatchlistClient() {
  const [symbols, setSymbols] = useState(() => readLocal<string[]>(WATCHLIST_KEY, ["AAPL", "MSFT", "NVDA"]));
  const [sort, setSort] = useState<SortKey>("symbol");
  const [sector, setSector] = useState("All");
  const [draft, setDraft] = useState("");
  const toast = useToast();
  const sectors = ["All", ...Array.from(new Set(quotes.map((quote) => quote.sector)))];
  const rows = useMemo(() => {
    const filtered = quotes.filter((quote) => symbols.includes(quote.symbol) && (sector === "All" || quote.sector === sector));
    return filtered.sort((a, b) => sort === "symbol" ? a.symbol.localeCompare(b.symbol) : sort === "price" ? b.price - a.price : sort === "change" ? b.changePercent - a.changePercent : b.marketCap - a.marketCap);
  }, [symbols, sector, sort]);

  function persist(next: string[]) {
    setSymbols(next);
    writeLocal(WATCHLIST_KEY, next);
  }

  function add() {
    const symbol = draft.trim().toUpperCase();
    if (!quotes.some((quote) => quote.symbol === symbol)) {
      toast({ title: "Ticker not found", description: "Use one of the mock market symbols." });
      return;
    }
    persist(addToWatchlist(symbols, symbol));
    setDraft("");
    toast({ title: `${symbol} added` });
  }

  if (!symbols.length) {
    return <EmptyState title="Your watchlist is empty" description="Add a ticker to start tracking mini trends and daily movement." action={<Button onClick={() => persist(["AAPL", "MSFT", "NVDA"])}>Add starter list</Button>} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="flex gap-2">
          <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add ticker" className="rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none" />
          <Button onClick={add}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <select value={sector} onChange={(event) => setSector(event.target.value)} className="rounded-md border border-white/10 bg-slate-900 px-3 py-2 text-sm">{sectors.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)} className="rounded-md border border-white/10 bg-slate-900 px-3 py-2 text-sm">
            <option value="symbol">Symbol</option><option value="price">Price</option><option value="change">Daily change</option><option value="marketCap">Market cap</option>
          </select>
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border border-white/10">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-white/5 text-left text-xs uppercase text-slate-500"><tr><th className="p-3">Symbol</th><th className="p-3">Price</th><th className="p-3">Daily change</th><th className="p-3">Sector</th><th className="p-3">Trend</th><th className="p-3"></th></tr></thead>
          <tbody>
            {rows.map((quote) => (
              <tr key={quote.symbol} className="border-t border-white/10">
                <td className="p-3"><Link href={`/stock/${quote.symbol}`} className="font-semibold text-teal-300">{quote.symbol}</Link><div className="text-xs text-slate-500">{quote.name}</div></td>
                <td className="p-3">{formatCurrency(quote.price)}</td>
                <td className={`p-3 ${quote.changePercent >= 0 ? "text-teal-300" : "text-red-300"}`}>{formatPercent(quote.changePercent)}</td>
                <td className="p-3">{quote.sector}</td>
                <td className="h-14 w-40 p-3"><MiniSparkline data={generateHistory(quote.symbol, "1M").slice(-18)} positive={quote.changePercent >= 0} /></td>
                <td className="p-3 text-right"><button aria-label={`Remove ${quote.symbol}`} onClick={() => persist(removeFromWatchlist(symbols, quote.symbol))} className="rounded-md p-2 hover:bg-white/10"><Trash2 className="h-4 w-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
