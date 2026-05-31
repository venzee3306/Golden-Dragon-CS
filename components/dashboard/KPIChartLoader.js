"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const KPIChart = dynamic(() => import("./KPIChart").then((m) => m.KPIChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[280px] w-full rounded-xl bg-zinc-800" />,
});

export function KPIChartLoader({ data }) {
  return <KPIChart data={data} />;
}
