import { PortfolioClient } from "@/components/portfolio/portfolio-client";

export default function PortfolioPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Portfolio Simulator</h1><p className="mt-2 text-slate-500 dark:text-slate-400">Trade with $100,000 virtual cash, validate orders, and model allocation risk.</p></div>
      <PortfolioClient />
    </div>
  );
}
