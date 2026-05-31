import { Skeleton } from "@/components/ui/skeleton";

export default function PlayersLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-32 bg-zinc-800" />
      <Skeleton className="h-10 w-80 bg-zinc-800" />
      <Skeleton className="h-96 rounded-xl bg-zinc-800" />
    </div>
  );
}
