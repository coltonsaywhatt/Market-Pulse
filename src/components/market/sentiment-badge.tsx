import { Badge } from "@/components/ui/badge";
import type { Sentiment } from "@/lib/market/types";
import { cn } from "@/lib/utils/cn";

export function SentimentBadge({ sentiment }: { sentiment: Sentiment }) {
  return (
    <Badge
      className={cn(
        sentiment === "Positive" && "border-teal-300/30 bg-teal-300/15 text-teal-700 dark:text-teal-200",
        sentiment === "Negative" && "border-red-300/30 bg-red-300/15 text-red-700 dark:text-red-200",
        sentiment === "Neutral" && "border-slate-300/30 bg-slate-300/10",
      )}
    >
      {sentiment}
    </Badge>
  );
}
