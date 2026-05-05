import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatPercent } from "@/lib/market/calculations";
import { generateHistory } from "@/lib/market/mock-data";
import type { Quote } from "@/lib/market/types";
import { cn } from "@/lib/utils/cn";
import { MiniSparkline } from "../charts/stock-chart";

export function TickerCard({ quote }: { quote: Quote }) {
  const positive = quote.changePercent >= 0;
  return (
    <Link href={`/stock/${quote.symbol}`}>
      <Card className="group h-full p-4 transition hover:-translate-y-1 hover:border-teal-300/40">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">{quote.symbol}</h3>
              <Badge>{quote.sector}</Badge>
            </div>
            <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">{quote.name}</p>
          </div>
          <div className="text-right">
            <div className="font-semibold">{formatCurrency(quote.price)}</div>
            <div className={cn("text-sm", positive ? "text-teal-500 dark:text-teal-300" : "text-red-500 dark:text-red-300")}>{formatPercent(quote.changePercent)}</div>
          </div>
        </div>
        <div className="mt-4 h-12">
          <MiniSparkline data={generateHistory(quote.symbol, "1M").slice(-16)} positive={positive} />
        </div>
      </Card>
    </Link>
  );
}
