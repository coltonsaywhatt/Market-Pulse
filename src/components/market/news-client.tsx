"use client";

import { useMemo, useState } from "react";
import { NewsCard } from "@/components/market/news-card";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/state";
import type { MarketNews, Sentiment } from "@/lib/market/types";

export function NewsClient({ items }: { items: MarketNews[] }) {
  const [symbol, setSymbol] = useState("");
  const [sentiment, setSentiment] = useState<Sentiment | "All">("All");
  const filtered = useMemo(() => items.filter((item) => (!symbol || item.symbols.includes(symbol.toUpperCase())) && (sentiment === "All" || item.sentiment === sentiment)), [items, symbol, sentiment]);

  return (
    <div className="space-y-4">
      <Card className="flex flex-col gap-3 md:flex-row">
        <input value={symbol} onChange={(event) => setSymbol(event.target.value)} placeholder="Filter by ticker" className="rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none" />
        <select value={sentiment} onChange={(event) => setSentiment(event.target.value as Sentiment | "All")} className="rounded-md border border-white/10 bg-slate-900 px-3 py-2 text-sm">
          <option>All</option><option>Positive</option><option>Neutral</option><option>Negative</option>
        </select>
      </Card>
      {filtered.length ? <div className="grid gap-4 lg:grid-cols-2">{filtered.map((item) => <NewsCard key={item.id} item={item} />)}</div> : <EmptyState title="No matching news" description="Clear filters or try another ticker from the mock market universe." />}
    </div>
  );
}
