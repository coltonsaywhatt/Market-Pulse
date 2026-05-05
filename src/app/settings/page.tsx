import { SettingsPanel } from "@/components/market/settings-panel";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Settings</h1><p className="mt-2 text-slate-500 dark:text-slate-400">Personalize dashboard behavior and manage local data.</p></div>
      <SettingsPanel />
    </div>
  );
}
