import { Badge as UIBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { STATUS_COLORS, PRIORITY_COLORS } from "@/lib/constants";

export function StatusBadge({ status }) {
  return (
    <UIBadge
      variant="outline"
      className={cn("capitalize border", STATUS_COLORS[status] || STATUS_COLORS.open)}
    >
      {status}
    </UIBadge>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <UIBadge
      variant="outline"
      className={cn("capitalize border", PRIORITY_COLORS[priority] || PRIORITY_COLORS.medium)}
    >
      {priority}
    </UIBadge>
  );
}

export function CategoryBadge({ category }) {
  return (
    <UIBadge variant="outline" className="capitalize border border-zinc-600 text-zinc-300">
      {category}
    </UIBadge>
  );
}
