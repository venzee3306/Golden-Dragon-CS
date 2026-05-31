"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { delay } from "@/lib/mock-data";

export function TicketChat({ ticket, onUpdate }) {
  const [messages, setMessages] = useState(ticket.messages);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSend() {
    if (!reply.trim()) return;
    setSending(true);
    await delay();
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: "agent",
      text: reply.trim(),
      at: new Date().toISOString(),
    };
    const updated = [...messages, newMsg];
    setMessages(updated);
    onUpdate?.({ ...ticket, messages: updated });
    setReply("");
    setSending(false);
    toast.success("Reply sent");
  }

  return (
    <div className="flex flex-col h-full gd-card">
      <div className="p-4 border-b border-amber-500/15">
        <h2 className="font-semibold">{ticket.subject}</h2>
        <p className="text-sm text-zinc-500">{ticket.id} · {ticket.playerName}</p>
      </div>
      <ScrollArea className="flex-1 p-4 h-[400px] lg:h-[500px]">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex",
                msg.sender === "agent" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm",
                  msg.sender === "agent"
                    ? "bg-amber-400/20 text-zinc-100 rounded-br-md border border-amber-500/20"
                    : "bg-zinc-800 text-zinc-200 rounded-bl-md"
                )}
              >
                <p>{msg.text}</p>
                <p className="text-[10px] text-zinc-500 mt-1 text-right">
                  {format(parseISO(msg.at), "HH:mm")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-amber-500/15 flex gap-2">
        <Textarea
          placeholder="Type your reply..."
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          className="min-h-[60px] bg-zinc-950 border-amber-500/15 resize-none"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <Button
          onClick={handleSend}
          disabled={sending}
          className="bg-amber-400 text-zinc-950 hover:bg-amber-300 shrink-0"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );
}
