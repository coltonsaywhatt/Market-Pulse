import { AlertCircle, Search } from "lucide-react";
import { Button } from "./button";
import { Card } from "./card";

export function LoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="h-20 animate-pulse rounded-lg border border-white/10 bg-slate-400/10" />
      ))}
    </div>
  );
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <Card className="flex flex-col items-center justify-center gap-3 py-12 text-center">
      <Search className="h-8 w-8 text-teal-300" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {action}
    </Card>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <Card className="flex items-center justify-between gap-4 border-red-400/30">
      <div className="flex items-center gap-3">
        <AlertCircle className="h-5 w-5 text-red-300" />
        <p className="text-sm">{message}</p>
      </div>
      {onRetry ? <Button onClick={onRetry}>Retry</Button> : null}
    </Card>
  );
}
