"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TicketChat } from "./TicketChat";
import { TicketDetail } from "./TicketDetail";

export function TicketDetailView({ ticket: initialTicket }) {
  return (
    <div className="space-y-4">
      <Link
        href="/tickets"
        className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-amber-400"
      >
        <ArrowLeft className="h-4 w-4" /> Back to tickets
      </Link>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TicketChat ticket={initialTicket} />
        </div>
        <div>
          <TicketDetail ticket={initialTicket} />
        </div>
      </div>
    </div>
  );
}
