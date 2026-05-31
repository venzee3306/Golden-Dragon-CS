"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Search, Bell, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { AUTH_STORAGE_KEY, AGENT } from "@/lib/constants";
import { notifications } from "@/lib/mock-data";
import { formatDistanceToNow } from "date-fns";

export function Header() {
  const router = useRouter();
  const unread = notifications.filter((n) => !n.read).length;

  function handleLogout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    toast.success("Logged out successfully");
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-amber-500/15 bg-zinc-950/90 backdrop-blur-md px-4 lg:px-6">
      <div className="flex-1 max-w-md ml-10 lg:ml-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <Input
            placeholder="Search tickets, players..."
            className="pl-9 bg-zinc-900/50 border-amber-500/15 h-9"
          />
        </div>
      </div>

      <Popover>
        <PopoverTrigger
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-amber-400"
        >
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {unread}
            </span>
          )}
        </PopoverTrigger>
        <PopoverContent className="w-80 gd-card p-0" align="end">
          <div className="p-3 border-b border-amber-500/15">
            <p className="font-semibold text-sm">Notifications</p>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="p-3 border-b border-zinc-800/50 hover:bg-zinc-800/30"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium">{n.title}</p>
                  {!n.read && <Badge className="bg-amber-400/20 text-amber-400 text-[10px]">New</Badge>}
                </div>
                <p className="text-xs text-zinc-500 mt-1">{n.message}</p>
                <p className="text-[10px] text-zinc-600 mt-1">
                  {formatDistanceToNow(new Date(n.time), { addSuffix: true })}
                </p>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <div className="flex items-center gap-3 pl-2 border-l border-amber-500/15">
        <Avatar className="h-8 w-8 border border-amber-500/30">
          <AvatarFallback className="bg-amber-400/20 text-amber-400 text-xs font-bold">
            {AGENT.avatar}
          </AvatarFallback>
        </Avatar>
        <div className="hidden sm:block">
          <p className="text-sm font-medium leading-none">{AGENT.name}</p>
          <p className="text-xs text-zinc-500">{AGENT.role}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="text-zinc-500 hover:text-red-400"
          title="Logout"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
