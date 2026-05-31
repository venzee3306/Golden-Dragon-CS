"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { StatusBadge, PriorityBadge, CategoryBadge } from "@/components/common/Badge";
import { format, parseISO } from "date-fns";
import { simulateAction } from "@/lib/mock-data";
import {
  XCircle,
  ArrowUpCircle,
  DollarSign,
  ArrowRightLeft,
} from "lucide-react";

export function TicketDetail({ ticket }) {
  async function handleAction(action) {
    await simulateAction(action);
    toast.success(`Ticket ${action.toLowerCase()} successfully`);
  }

  return (
    <div className="gd-card p-5 space-y-5 h-fit">
      <div>
        <h3 className="font-semibold text-lg">Player Info</h3>
        <p className="text-amber-400 mt-1">{ticket.playerName}</p>
        <p className="text-sm text-zinc-500">{ticket.playerEmail}</p>
        <p className="text-xs text-zinc-600 font-mono mt-1">{ticket.playerId}</p>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={ticket.status} />
          <PriorityBadge priority={ticket.priority} />
          <CategoryBadge category={ticket.category} />
        </div>
        <p className="text-sm text-zinc-500">
          Assigned: <span className="text-zinc-300">{ticket.assignedTo}</span>
        </p>
        <p className="text-sm text-zinc-500">
          Created: {format(parseISO(ticket.createdAt), "PPp")}
        </p>
      </div>

      <div className="space-y-2 pt-2 border-t border-amber-500/15">
        <p className="text-sm font-medium text-zinc-400">Quick Actions</p>
        <Button
          variant="outline"
          className="w-full justify-start border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
          onClick={() => handleAction("Close")}
        >
          <XCircle className="h-4 w-4 mr-2" /> Close Ticket
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
          onClick={() => handleAction("Escalate")}
        >
          <ArrowUpCircle className="h-4 w-4 mr-2" /> Escalate
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
          onClick={() => handleAction("Refund")}
        >
          <DollarSign className="h-4 w-4 mr-2" /> Issue Refund
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start border-zinc-500/30 text-zinc-300 hover:bg-zinc-800"
          onClick={() => handleAction("Transfer")}
        >
          <ArrowRightLeft className="h-4 w-4 mr-2" /> Transfer
        </Button>
      </div>
    </div>
  );
}
