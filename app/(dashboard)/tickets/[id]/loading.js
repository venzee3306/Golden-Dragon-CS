import { Skeleton } from "@/components/ui/skeleton";

export default function TicketDetailLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-6 w-32 bg-zinc-800" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-[600px] lg:col-span-2 rounded-xl bg-zinc-800" />
        <Skeleton className="h-96 rounded-xl bg-zinc-800" />
      </div>
    </div>
  );
}
