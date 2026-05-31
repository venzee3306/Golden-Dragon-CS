"use client";

import { useState, useMemo } from "react";
import { DataTable } from "@/components/common/DataTable";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";
import { PlayerProfileModal } from "./PlayerProfileModal";

export function PlayersTable({ players }) {
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const columns = useMemo(
    () => [
      { accessorKey: "id", header: "Player ID", cell: ({ row }) => <span className="font-mono text-amber-400">{row.original.id}</span> },
      { accessorKey: "name", header: "Name" },
      { accessorKey: "email", header: "Email" },
      { accessorKey: "country", header: "Country" },
      {
        accessorKey: "balance",
        header: "Balance",
        cell: ({ row }) => `$${row.original.balance.toLocaleString()}`,
      },
      {
        accessorKey: "kyc",
        header: "KYC",
        cell: ({ row }) => <span className="capitalize">{row.original.kyc}</span>,
      },
      {
        accessorKey: "vip",
        header: "VIP",
        cell: ({ row }) =>
          row.original.vip ? (
            <Badge className="bg-amber-400/20 text-amber-400 border-amber-500/30">VIP</Badge>
          ) : (
            <span className="text-zinc-600">—</span>
          ),
      },
      {
        accessorKey: "joined",
        header: "Joined",
        cell: ({ row }) => format(parseISO(row.original.joined), "MMM yyyy"),
      },
    ],
    []
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={players}
        onRowClick={(row) => {
          setSelected(row);
          setOpen(true);
        }}
        pageSize={10}
      />
      <PlayerProfileModal player={selected} open={open} onOpenChange={setOpen} />
    </>
  );
}
