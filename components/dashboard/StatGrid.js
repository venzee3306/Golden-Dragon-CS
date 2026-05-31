import { KPICard } from "./KPICard";
import { Ticket, MessageCircle, Clock, CheckCircle2 } from "lucide-react";

export function StatGrid({ kpis }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KPICard
        title="Open Tickets"
        value={kpis.openTickets}
        subtitle="Awaiting response"
        icon={Ticket}
        trend={{ positive: false, label: "+3 since yesterday" }}
      />
      <KPICard
        title="Active Chats"
        value={kpis.activeChats}
        subtitle="Live sessions"
        icon={MessageCircle}
        trend={{ positive: true, label: "2 new in queue" }}
      />
      <KPICard
        title="Avg Response Time"
        value={kpis.avgResponseTime}
        subtitle="Last 24 hours"
        icon={Clock}
        trend={{ positive: true, label: "-12% vs last week" }}
      />
      <KPICard
        title="Resolution Rate"
        value={kpis.resolutionRate}
        subtitle="This week"
        icon={CheckCircle2}
        trend={{ positive: true, label: "+2% improvement" }}
      />
    </div>
  );
}
