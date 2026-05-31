import { Skeleton } from "@/components/ui/skeleton";

export default function LiveChatsLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-40 bg-zinc-800" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-96 rounded-xl bg-zinc-800" />
        <Skeleton className="h-96 rounded-xl bg-zinc-800 lg:col-span-2" />
      </div>
    </div>
  );
}
