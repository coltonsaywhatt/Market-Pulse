"use client";

export const WATCHLIST_KEY = "marketpulse.watchlist";

export function addToWatchlist(symbols: string[], symbol: string) {
  const normalized = symbol.toUpperCase();
  return Array.from(new Set([normalized, ...symbols]));
}

export function removeFromWatchlist(symbols: string[], symbol: string) {
  return symbols.filter((item) => item !== symbol.toUpperCase());
}
