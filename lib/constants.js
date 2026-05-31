import {
  LayoutDashboard,
  Ticket,
  MessageCircle,
  Users,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

export const AUTH_STORAGE_KEY = "gdcs_auth";

export const AGENT = {
  name: "Sarah Chen",
  email: "sarah.chen@goldendragon.com",
  avatar: "SC",
  role: "Senior CS Agent",
};

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/tickets", label: "Tickets", icon: Ticket },
  { href: "/live-chats", label: "Live Chats", icon: MessageCircle },
  { href: "/players", label: "Players", icon: Users },
  { href: "/knowledge", label: "Knowledge Base", icon: BookOpen },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export const TICKET_STATUSES = [
  { value: "open", label: "Open" },
  { value: "pending", label: "Pending" },
  { value: "resolved", label: "Resolved" },
  { value: "escalated", label: "Escalated" },
];

export const TICKET_PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];

export const TICKET_CATEGORIES = [
  { value: "withdrawal", label: "Withdrawal" },
  { value: "bonus", label: "Bonus" },
  { value: "game", label: "Game Issue" },
  { value: "kyc", label: "KYC" },
  { value: "rg", label: "Responsible Gaming" },
  { value: "deposit", label: "Deposit" },
];

export const STATUS_COLORS = {
  open: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  pending: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  resolved: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  escalated: "bg-red-500/20 text-red-400 border-red-500/30",
};

export const PRIORITY_COLORS = {
  low: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
  medium: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  high: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  urgent: "bg-red-500/20 text-red-400 border-red-500/30",
};
