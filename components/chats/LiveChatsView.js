"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { ChatList } from "./ChatList";
import { ChatWindow } from "./ChatWindow";
import { useChats } from "@/hooks/useChats";

export function LiveChatsView() {
  const { chats, loading, selectedId, setSelectedId, selectedChat, sendAgentMessage } = useChats();

  if (loading) {
    return (
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-96 rounded-xl bg-zinc-800 lg:col-span-1" />
        <Skeleton className="h-96 rounded-xl bg-zinc-800 lg:col-span-2" />
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="gd-card lg:col-span-1">
        <div className="p-3 border-b border-amber-500/15">
          <p className="font-medium text-sm">Active Sessions ({chats.length})</p>
        </div>
        <ChatList chats={chats} selectedId={selectedId} onSelect={setSelectedId} />
      </div>
      <div className="lg:col-span-2">
        <ChatWindow chat={selectedChat} onSend={sendAgentMessage} />
      </div>
    </div>
  );
}
