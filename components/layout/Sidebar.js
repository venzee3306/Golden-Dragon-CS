"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

function NavLinks({ collapsed, onNavigate }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-2">
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-amber-400/15 text-amber-400 border border-amber-500/20"
                : "text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-100"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col gd-sidebar-pattern">
      <div className={cn("flex items-center gap-2 border-b border-amber-500/15 p-4", collapsed && "justify-center")}>
        <span className="text-2xl">🐉</span>
        {!collapsed && (
          <div>
            <p className="font-bold text-amber-400 leading-tight">Golden Dragon</p>
            <p className="text-xs text-zinc-500">Customer Service</p>
          </div>
        )}
      </div>
      <div className="flex-1 py-4 overflow-y-auto">
        <NavLinks collapsed={collapsed} />
      </div>
      <div className="hidden lg:flex border-t border-amber-500/15 p-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-zinc-400 hover:text-amber-400"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "hidden lg:flex flex-col border-r border-amber-500/15 bg-zinc-950 transition-all duration-300",
          collapsed ? "w-[72px]" : "w-64"
        )}
      >
        {sidebarContent}
      </aside>

      <Sheet>
        <SheetTrigger
          className="lg:hidden fixed top-3 left-3 z-50 inline-flex h-9 w-9 items-center justify-center rounded-lg text-amber-400 hover:bg-zinc-800"
        >
          <Menu className="h-5 w-5" />
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0 bg-zinc-950 border-amber-500/20">
          {sidebarContent}
        </SheetContent>
      </Sheet>
    </>
  );
}
