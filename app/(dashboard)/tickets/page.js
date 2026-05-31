import { TicketTable } from "@/components/tickets/TicketTable";
import { fetchTickets } from "@/lib/mock-data";

export const metadata = {
  title: "Tickets | Golden Dragon CS",
};

export default async function TicketsPage() {
  const tickets = await fetchTickets();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tickets</h1>
        <p className="text-sm text-zinc-500">Manage and resolve player support tickets</p>
      </div>
      <TicketTable tickets={tickets} />
    </div>
  );
}
