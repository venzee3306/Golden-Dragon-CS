import { Skeleton } from "@/components/ui/skeleton";

export default function KnowledgeLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-48 bg-zinc-800" />
      <Skeleton className="h-10 w-80 bg-zinc-800" />
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-40 rounded-xl bg-zinc-800" />
        ))}
      </div>
    </div>
  );
}
