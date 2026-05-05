import { Activity, ArrowDownRight, ArrowUpRight, Brain, Clock, Gauge } from "lucide-react";
import { DashboardChart } from "@/components/market/dashboard-chart";
import { NewsCard } from "@/components/market/news-card";
import { StatCard } from "@/components/market/stat-card";
import { TickerCard } from "@/components/market/ticker-card";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatPercent } from "@/lib/market/calculations";
import { getGainersLosers, getMarketNews, getMarketOverview, getTrendingTickers } from "@/lib/market/service";
import { cn } from "@/lib/utils/cn";

export default async function DashboardPage() {
  const [overview, trending, movers, previewNews] = await Promise.all([getMarketOverview(), getTrendingTickers(), getGainersLosers(), getMarketNews()]);

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <Badge className="mb-3 border-teal-300/30 bg-teal-300/10 text-teal-700 dark:text-teal-200">Live-ready mock data layer</Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">MarketPulse Pro</h1>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">A premium market command center for tracking stocks, simulating trades, and reading sentiment without needing live API keys.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Clock className="h-4 w-4" /> Last updated {new Date(overview.lastUpdated).toLocaleTimeString()}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {overview.indexes.map((index) => (
          <Card key={index.symbol} className="p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-500 dark:text-slate-400">{index.name}</div>
              {index.changePercent >= 0 ? <ArrowUpRight className="h-4 w-4 text-teal-300" /> : <ArrowDownRight className="h-4 w-4 text-red-300" />}
            </div>
            <div className="mt-3 text-2xl font-semibold">{index.price.toLocaleString()}</div>
            <div className={cn("mt-1 text-sm", index.changePercent >= 0 ? "text-teal-500 dark:text-teal-300" : "text-red-500 dark:text-red-300")}>{formatPercent(index.changePercent)}</div>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.5fr_.85fr]">
        <DashboardChart />
        <div className="space-y-4">
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-teal-300/20 text-teal-300"><Brain className="h-5 w-5" /></div>
              <div>
                <h2 className="font-semibold">Market Mood</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Breadth, sector momentum, and index trend</p>
              </div>
            </div>
            <div className="mt-5 text-4xl font-bold">{overview.mood}</div>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Technology and healthcare breadth are leading while energy remains the main drag.</p>
          </Card>
          <StatCard label="Portfolio preview" value={formatCurrency(100000)} helper="Start simulator with virtual cash" />
          <StatCard label="Watchlist preview" value="0 saved" helper="Add tickers from detail pages or watchlist" />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Trending Tickers</h2>
            <Activity className="h-5 w-5 text-teal-300" />
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {trending.map((quote) => <TickerCard key={quote.symbol} quote={quote} />)}
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Sector Performance</h2>
          <div className="space-y-3">
            {overview.sectors.map((sector) => (
              <div key={sector.sector}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{sector.sector}</span>
                  <span className={sector.changePercent >= 0 ? "text-teal-300" : "text-red-300"}>{formatPercent(sector.changePercent)}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-500/20"><div className="h-full rounded-full bg-teal-300" style={{ width: `${sector.breadth}%` }} /></div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Top Gainers</h2>
          <div className="space-y-3">{movers.gainers.map((quote) => <Mover key={quote.symbol} quote={quote} />)}</div>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Top Losers</h2>
          <div className="space-y-3">{movers.losers.map((quote) => <Mover key={quote.symbol} quote={quote} />)}</div>
        </Card>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2"><Gauge className="h-5 w-5 text-teal-300" /><h2 className="text-lg font-semibold">News Preview</h2></div>
        <div className="grid gap-4 lg:grid-cols-3">{previewNews.slice(0, 3).map((item) => <NewsCard key={item.id} item={item} />)}</div>
      </section>
    </div>
  );
}

function Mover({ quote }: { quote: Awaited<ReturnType<typeof getTrendingTickers>>[number] }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/5 p-3">
      <div>
        <div className="font-semibold">{quote.symbol}</div>
        <div className="text-xs text-slate-500">{quote.name}</div>
      </div>
      <div className="text-right">
        <div>{formatCurrency(quote.price)}</div>
        <div className={quote.changePercent >= 0 ? "text-teal-300" : "text-red-300"}>{formatPercent(quote.changePercent)}</div>
      </div>
    </div>
  );
}
