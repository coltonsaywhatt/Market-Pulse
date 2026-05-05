"use client";

import { RefreshCw } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { generateHistory, quotes } from "@/lib/market/mock-data";
import type { ChartRange } from "@/lib/market/types";
import { StockChart } from "../charts/stock-chart";
import { StockSearch } from "./stock-search";

const ranges: ChartRange[] = ["1D", "5D", "1M", "6M", "YTD", "1Y"];

export function DashboardChart() {
  const [symbol, setSymbol] = useState("AAPL");
  const [range, setRange] = useState<ChartRange>("1M");
  const quote = quotes.find((item) => item.symbol === symbol) ?? quotes[0];
  const data = useMemo(() => generateHistory(quote.symbol, range), [quote.symbol, range]);

  return (
    <Card className="p-5">
      <div className="mb-4 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div>
          <h2 className="text-lg font-semibold">Interactive Market Lens</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Selected ticker: {quote.name}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <StockSearch />
          <Button className="bg-white/10 text-slate-100 hover:bg-white/15" onClick={() => setSymbol(quotes[(quotes.findIndex((item) => item.symbol === symbol) + 1) % quotes.length].symbol)}>
            <RefreshCw className="h-4 w-4" /> Rotate
          </Button>
        </div>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {ranges.map((item) => (
          <button key={item} onClick={() => setRange(item)} className={`rounded-md border px-3 py-1.5 text-xs font-semibold ${range === item ? "border-teal-300 bg-teal-300 text-slate-950" : "border-white/10 bg-white/5"}`}>
            {item}
          </button>
        ))}
      </div>
      <StockChart data={data} />
    </Card>
  );
}
