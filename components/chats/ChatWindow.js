"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { delay } from "@/lib/mock-data";
import { toast } from "sonner";

export function ChatWindow({ chat, onSend }) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  if (!chat) {
    return (
      <div className="gd-card flex items-center justify-center h-full min-h-[400px] text-zinc-500">
        Select a chat to begin
      </div>
    );
  }

  async function handleSend() {
    if (!message.trim()) return;
    setSending(true);
    await delay(100, 300);
    onSend(message.trim());
    setMessage("");
    setSending(false);
    toast.success("Message sent");
  }

  return (
    <div className="gd-card flex flex-col h-full min-h-[400px] lg:min-h-[calc(100vh-12rem)]">
      <div className="p-4 border-b border-amber-500/15 flex items-center justify-between">
        <div>
          <p className="font-semibold">{chat.playerName}</p>
          <p className="text-xs text-emerald-400 flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </p>
        </div>
        <span className="text-xs text-zinc-500 font-mono">{chat.id}</span>
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-3">
          {chat.messages.map((msg) => (
            <div
              key={msg.id}
              className={cn("flex", msg.sender === "agent" ? "justify-end" : "justify-start")}
            >
              <div
                className={cn(
                  "max-w-[75%] rounded-2xl px-3 py-2 text-sm",
                  msg.sender === "agent"
                    ? "bg-amber-400/20 border border-amber-500/20 rounded-br-sm"
                    : "bg-zinc-800 rounded-bl-sm"
                )}
              >
                {msg.text}
                <p className="text-[10px] text-zinc-500 mt-1">
                  {format(parseISO(msg.at), "HH:mm")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-amber-500/15 flex gap-2">
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="bg-zinc-950 border-amber-500/15"
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button
          onClick={handleSend}
          disabled={sending}
          className="bg-amber-400 text-zinc-950 hover:bg-amber-300"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
