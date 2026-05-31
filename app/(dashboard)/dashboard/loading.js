import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-48 bg-zinc-800" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-xl bg-zinc-800" />
        ))}
      </div>
      <Skeleton className="h-[320px] rounded-xl bg-zinc-800" />
      <Skeleton className="h-64 rounded-xl bg-zinc-800" />
    </div>
  );
}
