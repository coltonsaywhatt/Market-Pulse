"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { quotes } from "@/lib/market/mock-data";

export function StockSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const matches = useMemo(() => {
    const normalized = query.toLowerCase();
    return quotes.filter((quote) => quote.symbol.toLowerCase().includes(normalized) || quote.name.toLowerCase().includes(normalized)).slice(0, 5);
  }, [query]);

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/80 px-4 py-3 shadow-sm dark:bg-slate-900/80">
        <Search className="h-4 w-4 text-slate-400" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search AAPL, NVIDIA, JPM..." className="w-full bg-transparent text-sm outline-none" aria-label="Search stocks" />
      </div>
      {query ? (
        <div className="glass absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-lg">
          {matches.map((quote) => (
            <button key={quote.symbol} className="flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-white/10" onClick={() => router.push(`/stock/${quote.symbol}`)}>
              <span>
                <span className="font-semibold">{quote.symbol}</span>
                <span className="ml-2 text-slate-500">{quote.name}</span>
              </span>
              <span className="text-xs text-slate-500">{quote.exchange}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
