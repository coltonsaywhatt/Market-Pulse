import { NewsClient } from "@/components/market/news-client";
import { getMarketNews } from "@/lib/market/service";

export default async function NewsPage() {
  const news = await getMarketNews();
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Market News & Sentiment</h1><p className="mt-2 text-slate-500 dark:text-slate-400">Structured mock news with ticker tags and sentiment labels, ready for a provider adapter.</p></div>
      <NewsClient items={news} />
    </div>
  );
}
