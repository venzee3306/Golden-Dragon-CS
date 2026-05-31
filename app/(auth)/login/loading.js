import { Skeleton } from "@/components/ui/skeleton";

export default function LoginLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
      <div className="w-full max-w-md space-y-4 p-8 rounded-xl border border-amber-500/15 bg-zinc-900">
        <Skeleton className="h-10 w-48 mx-auto bg-zinc-800" />
        <Skeleton className="h-4 w-64 mx-auto bg-zinc-800" />
        <Skeleton className="h-10 w-full bg-zinc-800" />
        <Skeleton className="h-10 w-full bg-zinc-800" />
        <Skeleton className="h-10 w-full bg-zinc-800" />
      </div>
    </div>
  );
}
