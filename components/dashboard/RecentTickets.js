"use client";

import Link from "next/link";
import { formatDistanceToNow, parseISO } from "date-fns";
import { DataTable } from "@/components/common/DataTable";
import { StatusBadge, PriorityBadge } from "@/components/common/Badge";

export function RecentTickets({ tickets }) {
  const columns = [
    {
      accessorKey: "id",
      header: "Ticket ID",
      cell: ({ row }) => (
        <Link
          href={`/tickets/${row.original.id}`}
          className="font-mono text-amber-400 hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          {row.original.id}
        </Link>
      ),
    },
    { accessorKey: "playerName", header: "Player" },
    { accessorKey: "subject", header: "Subject" },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: ({ row }) => <PriorityBadge priority={row.original.priority} />,
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ row }) => (
        <span className="text-zinc-500 text-sm">
          {formatDistanceToNow(parseISO(row.original.createdAt), { addSuffix: true })}
        </span>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={tickets}
      onRowClick={(row) => {
        window.location.href = `/tickets/${row.id}`;
      }}
      pageSize={5}
      enablePagination={false}
    />
  );
}
