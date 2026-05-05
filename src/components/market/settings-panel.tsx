"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/layout/toast-provider";
import type { ChartRange } from "@/lib/market/types";
import { removeLocal, readLocal, writeLocal } from "@/lib/storage/local-store";

interface Settings {
  theme: "dark" | "light";
  compact: boolean;
  animatedCharts: boolean;
  defaultTicker: string;
  defaultRange: ChartRange;
}

const defaults: Settings = { theme: "dark", compact: false, animatedCharts: true, defaultTicker: "AAPL", defaultRange: "1M" };

export function SettingsPanel() {
  const [settings, setSettings] = useState<Settings>(() => readLocal("marketpulse.settings", defaults));
  const toast = useToast();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", settings.theme === "dark");
    writeLocal("marketpulse.settings", settings);
  }, [settings]);

  function update(next: Partial<Settings>) {
    setSettings((current) => ({ ...current, ...next }));
    toast({ title: "Settings updated" });
  }

  function resetData() {
    ["marketpulse.watchlist", "marketpulse.portfolio", "marketpulse.settings"].forEach(removeLocal);
    setSettings(defaults);
    toast({ title: "Local app data reset" });
  }

  return (
    <Card className="max-w-3xl space-y-5">
      <label className="flex items-center justify-between gap-4"><span>Theme</span><select value={settings.theme} onChange={(event) => update({ theme: event.target.value as Settings["theme"] })} className="rounded-md border border-white/10 bg-slate-900 px-3 py-2"><option value="dark">Dark</option><option value="light">Light</option></select></label>
      <label className="flex items-center justify-between gap-4"><span>Compact dashboard mode</span><input type="checkbox" checked={settings.compact} onChange={(event) => update({ compact: event.target.checked })} /></label>
      <label className="flex items-center justify-between gap-4"><span>Animated charts</span><input type="checkbox" checked={settings.animatedCharts} onChange={(event) => update({ animatedCharts: event.target.checked })} /></label>
      <label className="flex items-center justify-between gap-4"><span>Default ticker</span><input value={settings.defaultTicker} onChange={(event) => update({ defaultTicker: event.target.value.toUpperCase() })} className="rounded-md border border-white/10 bg-white/10 px-3 py-2" /></label>
      <label className="flex items-center justify-between gap-4"><span>Default chart range</span><select value={settings.defaultRange} onChange={(event) => update({ defaultRange: event.target.value as ChartRange })} className="rounded-md border border-white/10 bg-slate-900 px-3 py-2"><option>1D</option><option>5D</option><option>1M</option><option>6M</option><option>YTD</option><option>1Y</option><option>5Y</option></select></label>
      <Button onClick={resetData} className="bg-red-400 text-white hover:bg-red-300"><RotateCcw className="h-4 w-4" /> Reset local app data</Button>
    </Card>
  );
}
