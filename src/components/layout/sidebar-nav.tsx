"use client";

import { BarChart3, Briefcase, Info, Newspaper, Settings, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const nav = [
  { href: "/", label: "Dashboard", icon: BarChart3 },
  { href: "/watchlist", label: "Watchlist", icon: Star },
  { href: "/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/news", label: "News", icon: Newspaper },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/about", label: "Case Study", icon: Info },
];

export function SidebarNav() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-slate-950/80 p-5 text-white backdrop-blur-xl lg:block">
      <Link href="/" className="mb-8 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-teal-300 text-slate-950">
          <BarChart3 className="h-5 w-5" />
        </div>
        <div>
          <div className="font-bold tracking-wide">MarketPulse Pro</div>
          <div className="text-xs text-slate-400">Premium market cockpit</div>
        </div>
      </Link>
      <nav className="space-y-1">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn("flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white", active && "bg-white/12 text-teal-200")}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/10 bg-white/5 p-4 text-xs text-slate-400">
        Press <span className="text-slate-200">Cmd+K</span> for command search.
      </div>
    </aside>
  );
}
