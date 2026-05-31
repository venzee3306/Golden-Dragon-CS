"use client";

import { Modal } from "@/components/common/Modal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/common/Badge";

export function PlayerProfileModal({ player, open, onOpenChange }) {
  if (!player) return null;

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={player.name}
      description={`${player.id} · ${player.country}`}
      className="max-w-2xl max-h-[85vh] overflow-y-auto"
    >
      <Tabs defaultValue="info" className="mt-4">
        <TabsList className="bg-zinc-900 border border-amber-500/15">
          <TabsTrigger value="info">Info</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="betting">Betting History</TabsTrigger>
          <TabsTrigger value="tickets">Past Tickets</TabsTrigger>
        </TabsList>

        <TabsContent value="info" className="space-y-3 mt-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><span className="text-zinc-500">Email</span><p>{player.email}</p></div>
            <div><span className="text-zinc-500">Balance</span><p className="text-amber-400">${player.balance.toLocaleString()}</p></div>
            <div><span className="text-zinc-500">KYC</span><p className="capitalize">{player.kyc}</p></div>
            <div><span className="text-zinc-500">VIP</span><p>{player.vip ? "Yes" : "No"}</p></div>
            <div><span className="text-zinc-500">Joined</span><p>{format(parseISO(player.joined), "PP")}</p></div>
            <div><span className="text-zinc-500">Status</span><Badge variant="outline" className="capitalize">{player.status}</Badge></div>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {player.transactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="font-mono text-xs">{tx.id}</TableCell>
                  <TableCell className="capitalize">{tx.type}</TableCell>
                  <TableCell>${tx.amount}</TableCell>
                  <TableCell>{tx.method}</TableCell>
                  <TableCell className="capitalize">{tx.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="betting" className="mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Game</TableHead>
                <TableHead>Bet</TableHead>
                <TableHead>Win</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {player.bettingHistory.map((b, i) => (
                <TableRow key={i}>
                  <TableCell>{b.game}</TableCell>
                  <TableCell>${b.bet}</TableCell>
                  <TableCell className={b.win > 0 ? "text-emerald-400" : ""}>${b.win}</TableCell>
                  <TableCell>{format(parseISO(b.date), "MMM d")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="tickets" className="mt-4">
          {player.pastTickets.length ? (
            <div className="space-y-2">
              {player.pastTickets.map((t) => (
                <div key={t.id} className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/50 border border-amber-500/10">
                  <div>
                    <p className="font-mono text-xs text-amber-400">{t.id}</p>
                    <p className="text-sm">{t.subject}</p>
                  </div>
                  <StatusBadge status={t.status} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-500 text-sm">No past tickets</p>
          )}
        </TabsContent>
      </Tabs>
    </Modal>
  );
}
