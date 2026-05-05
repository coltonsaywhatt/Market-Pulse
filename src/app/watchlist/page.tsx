import { Card } from "@/components/ui/card";
import { WatchlistClient } from "@/components/market/watchlist-client";

export default function WatchlistPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Watchlist</h1><p className="mt-2 text-slate-500 dark:text-slate-400">Track favorites with local persistence, sorting, filters, and sparklines.</p></div>
      <Card><WatchlistClient /></Card>
    </div>
  );
}
