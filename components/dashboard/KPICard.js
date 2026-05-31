import { cn } from "@/lib/utils";

export function KPICard({ title, value, subtitle, icon: Icon, trend }) {
  return (
    <div className="gd-card gd-gold-border p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-zinc-50">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-zinc-500">{subtitle}</p>}
          {trend && (
            <p className={cn("mt-2 text-xs font-medium", trend.positive ? "text-emerald-400" : "text-red-400")}>
              {trend.label}
            </p>
          )}
        </div>
        {Icon && (
          <div className="rounded-lg bg-amber-400/10 p-2.5 border border-amber-500/20">
            <Icon className="h-5 w-5 text-amber-400" />
          </div>
        )}
      </div>
    </div>
  );
}
