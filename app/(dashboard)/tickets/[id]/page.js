import { notFound } from "next/navigation";
import { TicketDetailView } from "@/components/tickets/TicketDetailView";
import { fetchTicketById } from "@/lib/mock-data";

export async function generateMetadata({ params }) {
  const { id } = await params;
  return { title: `${id} | Golden Dragon CS` };
}

export default async function TicketDetailPage({ params }) {
  const { id } = await params;
  const ticket = await fetchTicketById(id);

  if (!ticket) notFound();

  return <TicketDetailView ticket={ticket} />;
}
