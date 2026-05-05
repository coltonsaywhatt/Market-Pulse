"use client";

import { Command } from "cmdk";
import { BarChart3, Briefcase, Newspaper, Search, Settings, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { quotes } from "@/lib/market/mock-data";

const pages = [
  { label: "Dashboard", href: "/", icon: BarChart3 },
  { label: "Watchlist", href: "/watchlist", icon: Star },
  { label: "Portfolio", href: "/portfolio", icon: Briefcase },
  { label: "News", href: "/news", icon: Newspaper },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const stockItems = useMemo(() => quotes.map((quote) => ({ label: `${quote.symbol} - ${quote.name}`, href: `/stock/${quote.symbol}` })), []);

  function select(href: string) {
    setOpen(false);
    router.push(href);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/55 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <Command className="glass mx-auto mt-20 max-w-2xl overflow-hidden rounded-lg" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 text-teal-300" />
          <Command.Input autoFocus placeholder="Search tickers or jump to a page..." className="w-full bg-transparent text-sm outline-none" />
          <span className="rounded border border-white/10 px-2 py-1 text-xs text-slate-500">Esc</span>
        </div>
        <Command.List className="max-h-96 overflow-auto p-2">
          <Command.Empty className="p-4 text-sm text-slate-500">No results found.</Command.Empty>
          <Command.Group heading="Navigate" className="text-xs text-slate-500">
            {pages.map((page) => (
              <Command.Item key={page.href} value={page.label} onSelect={() => select(page.href)} className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm aria-selected:bg-white/10">
                <page.icon className="h-4 w-4" />
                {page.label}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Stocks" className="mt-2 text-xs text-slate-500">
            {stockItems.map((item) => (
              <Command.Item key={item.href} value={item.label} onSelect={() => select(item.href)} className="cursor-pointer rounded-md px-3 py-2 text-sm aria-selected:bg-white/10">
                {item.label}
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
