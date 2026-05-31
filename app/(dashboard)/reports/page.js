import { BarChart3, Download, Calendar, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Reports | Golden Dragon CS",
};

const reportCards = [
  {
    title: "Ticket Volume Report",
    description: "Daily and weekly ticket trends across all categories",
    icon: BarChart3,
  },
  {
    title: "Agent Performance",
    description: "Response times, resolution rates, and CSAT scores per agent",
    icon: TrendingUp,
  },
  {
    title: "Export Center",
    description: "Download CSV reports for tickets, players, and transactions",
    icon: Download,
  },
  {
    title: "Scheduled Reports",
    description: "Configure automated email reports for management",
    icon: Calendar,
  },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reports</h1>
        <p className="text-sm text-zinc-500">Analytics and export tools</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {reportCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="gd-card gd-gold-border p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-amber-400/10 p-2.5 border border-amber-500/20">
                  <Icon className="h-5 w-5 text-amber-400" />
                </div>
                <h3 className="font-semibold">{card.title}</h3>
              </div>
              <p className="text-sm text-zinc-500">{card.description}</p>
              <Button variant="outline" className="border-amber-500/30 text-amber-400" disabled>
                Coming Soon
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
