import { NextResponse } from "next/server";
import {
  getAllQuotes,
  getCompanyProfile,
  getGainersLosers,
  getHistoricalPrices,
  getMarketNews,
  getMarketOverview,
  getProviderStatus,
  getQuote,
  getTrendingTickers,
  searchTickers,
} from "@/lib/market/service";
import type { ChartRange } from "@/lib/market/types";

export async function GET(request: Request, { params }: { params: Promise<{ endpoint: string[] }> }) {
  const { searchParams } = new URL(request.url);
  const endpoint = (await params).endpoint;

  try {
    switch (endpoint[0]) {
      case "quote":
        return NextResponse.json(await getQuote(endpoint[1] ?? searchParams.get("symbol") ?? ""));
      case "history":
        return NextResponse.json(await getHistoricalPrices(endpoint[1] ?? "AAPL", (searchParams.get("range") as ChartRange) ?? "1M"));
      case "profile":
        return NextResponse.json(await getCompanyProfile(endpoint[1] ?? "AAPL"));
      case "overview":
        return NextResponse.json(await getMarketOverview());
      case "trending":
        return NextResponse.json(await getTrendingTickers());
      case "movers":
        return NextResponse.json(await getGainersLosers());
      case "news":
        return NextResponse.json(await getMarketNews(searchParams.get("symbol") ?? undefined));
      case "search":
        return NextResponse.json(await searchTickers(searchParams.get("q") ?? ""));
      case "quotes":
        return NextResponse.json(await getAllQuotes());
      case "status":
        return NextResponse.json(getProviderStatus());
      default:
        return NextResponse.json({ error: "Invalid market endpoint." }, { status: 404 });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Market data request failed.";
    return NextResponse.json({ error: message }, { status: message.includes("Unknown ticker") ? 404 : 500 });
  }
}
