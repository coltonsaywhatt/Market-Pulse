import { Card } from "@/components/ui/card";

const sections = [
  ["Project overview", "MarketPulse Pro is a portfolio-grade stock dashboard built as a complete fintech SaaS experience: dashboard, detail pages, watchlist, simulator, news, settings, and case study."],
  ["Problem it solves", "Investors and analysts need a fast way to understand market direction, inspect single-name risk, track favorites, and model portfolio exposure without jumping across fragmented tools."],
  ["Key features", "Interactive charts, local watchlists, virtual trading, allocation analytics, scenario simulation, sentiment filtering, command palette navigation, toast feedback, and API-route backed data access."],
  ["UX decisions", "The interface uses dense but readable cards, persistent navigation, mobile bottom tabs, high-contrast movement colors, skeleton-ready state components, and plain-English insight cards."],
  ["API/data architecture", "Market access is routed through server-side service functions and Next.js API routes. Mock data is the default, with environment-variable hooks for Alpha Vantage, Finnhub, Polygon, or similar providers."],
  ["Future improvements", "Live streaming quotes, authenticated Supabase persistence, alert rules, broker sandbox integrations, earnings calendars, and personalized factor exposure scoring."],
];

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-white/10 bg-gradient-to-br from-teal-300/20 via-blue-400/10 to-transparent p-8">
        <p className="text-sm font-semibold text-teal-300">Case Study</p>
        <h1 className="mt-3 text-4xl font-bold">Building a premium market dashboard that works without live API keys</h1>
        <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">This project emphasizes clean architecture, real-world UX, and extensible data boundaries so a mock-first prototype can become a production-backed fintech app.</p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map(([title, body]) => <Card key={title}><h2 className="text-lg font-semibold">{title}</h2><p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{body}</p></Card>)}
      </div>
    </div>
  );
}
