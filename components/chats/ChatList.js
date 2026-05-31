"use client";

import { cn } from "@/lib/utils";
import { formatDistanceToNow, parseISO } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ChatList({ chats, selectedId, onSelect }) {
  return (
    <ScrollArea className="h-[calc(100vh-12rem)]">
      <div className="space-y-1 p-2">
        {chats.map((chat) => (
          <button
            key={chat.id}
            type="button"
            onClick={() => onSelect(chat.id)}
            className={cn(
              "w-full text-left rounded-lg p-3 transition-colors",
              selectedId === chat.id
                ? "bg-amber-400/15 border border-amber-500/25"
                : "hover:bg-zinc-800/60 border border-transparent"
            )}
          >
            <div className="flex items-center justify-between">
              <p className="font-medium text-sm">{chat.playerName}</p>
              {chat.unread > 0 && (
                <Badge className="bg-amber-400 text-zinc-950 h-5 min-w-5 text-[10px]">
                  {chat.unread}
                </Badge>
              )}
            </div>
            <p className="text-xs text-zinc-500 mt-1 truncate">{chat.lastMessage}</p>
            <p className="text-[10px] text-zinc-600 mt-1">
              {formatDistanceToNow(parseISO(chat.startedAt), { addSuffix: true })}
            </p>
          </button>
        ))}
      </div>
    </ScrollArea>
  );
}
