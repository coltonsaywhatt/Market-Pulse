import { notFound } from "next/navigation";
import { StockDetailClient } from "@/components/market/stock-detail-client";
import { getMarketNews, getQuote } from "@/lib/market/service";

export default async function StockDetailPage({ params }: { params: Promise<{ symbol: string }> }) {
  const { symbol } = await params;
  try {
    const [quote, news] = await Promise.all([getQuote(symbol), getMarketNews(symbol)]);
    return <StockDetailClient quote={quote} news={news} />;
  } catch {
    notFound();
  }
}
