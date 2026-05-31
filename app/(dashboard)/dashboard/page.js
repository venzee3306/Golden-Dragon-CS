import { StatGrid } from "@/components/dashboard/StatGrid";
import { RecentTickets } from "@/components/dashboard/RecentTickets";
import { KPIChartLoader } from "@/components/dashboard/KPIChartLoader";
import { fetchKpis, fetchRecentTickets, fetchKpiChartData } from "@/lib/mock-data";

export const metadata = {
  title: "Overview | Golden Dragon CS",
};

export default async function DashboardPage() {
  const [kpis, recentTickets, chartData] = await Promise.all([
    fetchKpis(),
    fetchRecentTickets(8),
    fetchKpiChartData(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-50">Overview</h1>
        <p className="text-sm text-zinc-500">Golden Dragon support at a glance</p>
      </div>

      <StatGrid kpis={kpis} />

      <div className="gd-card p-5">
        <h2 className="font-semibold mb-4">Ticket Volume — Last 7 Days</h2>
        <KPIChartLoader data={chartData} />
      </div>

      <div className="gd-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Recent Tickets</h2>
          <a href="/tickets" className="text-sm text-amber-400 hover:underline">
            View all
          </a>
        </div>
        <RecentTickets tickets={recentTickets} />
      </div>
    </div>
  );
}
