import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsLoading() {
  return (
    <div className="space-y-6 max-w-2xl">
      <Skeleton className="h-8 w-32 bg-zinc-800" />
      <Skeleton className="h-48 rounded-xl bg-zinc-800" />
      <Skeleton className="h-40 rounded-xl bg-zinc-800" />
    </div>
  );
}
