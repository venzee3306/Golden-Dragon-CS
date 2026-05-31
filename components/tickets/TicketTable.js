"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";
import { DataTable } from "@/components/common/DataTable";
import { StatusBadge, PriorityBadge, CategoryBadge } from "@/components/common/Badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  TICKET_STATUSES,
  TICKET_PRIORITIES,
  TICKET_CATEGORIES,
} from "@/lib/constants";
import { simulateAction } from "@/lib/mock-data";

export function TicketTable({ tickets: initialTickets }) {
  const router = useRouter();
  const [globalFilter, setGlobalFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [rowSelection, setRowSelection] = useState({});

  const filtered = useMemo(() => {
    return initialTickets.filter((t) => {
      const q = globalFilter.toLowerCase();
      const matchSearch =
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.playerName.toLowerCase().includes(q);
      const matchStatus = statusFilter === "all" || t.status === statusFilter;
      const matchPriority = priorityFilter === "all" || t.priority === priorityFilter;
      const matchCategory = categoryFilter === "all" || t.category === categoryFilter;
      return matchSearch && matchStatus && matchPriority && matchCategory;
    });
  }, [initialTickets, globalFilter, statusFilter, priorityFilter, categoryFilter]);

  async function handleBulk(action) {
    const ids = Object.keys(rowSelection);
    if (!ids.length) {
      toast.error("Select tickets first");
      return;
    }
    await simulateAction(action);
    toast.success(`${action} applied to ${ids.length} ticket(s)`);
    setRowSelection({});
  }

  const columns = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
            onClick={(e) => e.stopPropagation()}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(v) => row.toggleSelected(!!v)}
            onClick={(e) => e.stopPropagation()}
          />
        ),
      },
      { accessorKey: "id", header: "ID", cell: ({ row }) => <span className="font-mono text-amber-400">{row.original.id}</span> },
      { accessorKey: "playerName", header: "Player" },
      { accessorKey: "subject", header: "Subject" },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => <CategoryBadge category={row.original.category} />,
      },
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
        cell: ({ row }) => format(parseISO(row.original.createdAt), "MMM d, yyyy"),
      },
    ],
    []
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row gap-3">
        <Input
          placeholder="Search ticket ID or player..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="lg:max-w-xs bg-zinc-900 border-amber-500/15"
        />
        <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
          <SelectTrigger className="w-full lg:w-36 bg-zinc-900 border-amber-500/15">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            {TICKET_STATUSES.map((s) => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={(v) => v && setPriorityFilter(v)}>
          <SelectTrigger className="w-full lg:w-36 bg-zinc-900 border-amber-500/15">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priority</SelectItem>
            {TICKET_PRIORITIES.map((p) => (
              <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={categoryFilter} onValueChange={(v) => v && setCategoryFilter(v)}>
          <SelectTrigger className="w-full lg:w-40 bg-zinc-900 border-amber-500/15">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {TICKET_CATEGORIES.map((c) => (
              <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => handleBulk("Close")}>Bulk Close</Button>
        <Button variant="outline" size="sm" onClick={() => handleBulk("Escalate")}>Bulk Escalate</Button>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
        rowSelection={rowSelection}
        setRowSelection={setRowSelection}
        onRowClick={(row) => router.push(`/tickets/${row.id}`)}
        pageSize={10}
      />
    </div>
  );
}
