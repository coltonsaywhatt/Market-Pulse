export function RiskMeter({ score }: { score: number }) {
  const label = score > 70 ? "High" : score > 42 ? "Moderate" : "Low";
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium">Risk score</span>
        <span>{score}/100 - {label}</span>
      </div>
      <div className="h-2 rounded-full bg-slate-500/20">
        <div className="h-full rounded-full bg-gradient-to-r from-teal-300 via-amber-300 to-red-400" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}
