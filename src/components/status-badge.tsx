import { Badge } from "@/components/ui/badge";
import type { MysteryStatus, NodeStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const nodeStyles: Record<NodeStatus, string> = {
  root: "bg-foreground text-background border-transparent",
  open: "bg-sky-500/15 text-sky-800 dark:text-sky-200 border-sky-500/30",
  active: "bg-amber-500/15 text-amber-900 dark:text-amber-100 border-amber-500/30",
  promising:
    "bg-emerald-500/15 text-emerald-900 dark:text-emerald-100 border-emerald-500/30",
  weak: "bg-orange-500/10 text-orange-900 dark:text-orange-100 border-orange-500/25",
  "dead-end": "bg-muted text-muted-foreground border-border line-through decoration-muted-foreground/50",
  resolved:
    "bg-violet-500/15 text-violet-900 dark:text-violet-100 border-violet-500/30",
};

const mysteryStyles: Record<MysteryStatus, string> = {
  open: "bg-sky-500/15 text-sky-800 dark:text-sky-200 border-sky-500/30",
  contested:
    "bg-amber-500/15 text-amber-900 dark:text-amber-100 border-amber-500/30",
  "partially-resolved":
    "bg-violet-500/15 text-violet-900 dark:text-violet-100 border-violet-500/30",
};

const nodeLabels: Record<NodeStatus, string> = {
  root: "root",
  open: "open",
  active: "active",
  promising: "promising",
  weak: "weak",
  "dead-end": "dead end",
  resolved: "settled",
};

export function NodeStatusBadge({
  status,
  className,
}: {
  status: NodeStatus;
  className?: string;
}) {
  return (
    <Badge
      variant="outline"
      className={cn("font-mono text-[10px] uppercase tracking-wide", nodeStyles[status], className)}
    >
      {nodeLabels[status]}
    </Badge>
  );
}

export function MysteryStatusBadge({
  status,
  className,
}: {
  status: MysteryStatus;
  className?: string;
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-mono text-[10px] uppercase tracking-wide",
        mysteryStyles[status],
        className
      )}
    >
      {status.replace("-", " ")}
    </Badge>
  );
}
