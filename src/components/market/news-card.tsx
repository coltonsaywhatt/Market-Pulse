import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { MarketNews } from "@/lib/market/types";
import { SentimentBadge } from "./sentiment-badge";

export function NewsCard({ item }: { item: MarketNews }) {
  return (
    <Card className="p-4 transition hover:border-teal-300/30">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          {item.source} · {new Date(item.date).toLocaleString()}
        </div>
        <SentimentBadge sentiment={item.sentiment} />
      </div>
      <h3 className="text-base font-semibold leading-snug">{item.headline}</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.symbols.map((symbol) => (
          <Badge key={symbol}>{symbol}</Badge>
        ))}
      </div>
    </Card>
  );
}
