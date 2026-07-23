"use client";

import { useEffect, useMemo, useState } from "react";
import { GitBranch, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NodeStatusBadge } from "@/components/status-badge";
import { NodeDetail } from "@/components/node-detail";
import { levelsFromRoot, pathToRoot } from "@/lib/graph";
import type { ExplorationEdge, Mystery } from "@/lib/types";
import { cn } from "@/lib/utils";

const kindColor: Record<ExplorationEdge["kind"], string> = {
  "forks-to": "text-sky-600 dark:text-sky-400",
  "leads-to": "text-muted-foreground",
  supports: "text-emerald-600 dark:text-emerald-400",
  undermines: "text-orange-600 dark:text-orange-400",
  alternative: "text-violet-600 dark:text-violet-400",
  updates: "text-amber-600 dark:text-amber-400",
};

export function ExplorationGraph({ mystery }: { mystery: Mystery }) {
  const [selectedId, setSelectedId] = useState(mystery.rootId);
  const [mobileOpen, setMobileOpen] = useState(false);

  const levels = useMemo(() => levelsFromRoot(mystery), [mystery]);
  const selected = mystery.nodes.find((n) => n.id === selectedId) ?? mystery.nodes[0];
  const path = useMemo(
    () => new Set(pathToRoot(mystery, selectedId)),
    [mystery, selectedId]
  );

  // Edges that touch the selected path (for subtle highlight)
  const pathEdgeKeys = useMemo(() => {
    const keys = new Set<string>();
    const ids = pathToRoot(mystery, selectedId);
    for (let i = 0; i < ids.length - 1; i++) {
      keys.add(`${ids[i]}→${ids[i + 1]}`);
    }
    return keys;
  }, [mystery, selectedId]);

  useEffect(() => {
    // Sync hash for shareable node links
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && mystery.nodes.some((n) => n.id === hash)) {
      setSelectedId(hash);
    }
  }, [mystery.nodes]);

  function select(id: string) {
    setSelectedId(id);
    setMobileOpen(true);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_minmax(320px,400px)] lg:gap-0 lg:overflow-hidden lg:rounded-xl lg:border lg:border-border">
      {/* Graph pane */}
      <div className="min-w-0 rounded-xl border border-border bg-card lg:rounded-none lg:border-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2 text-sm font-medium">
            <GitBranch className="size-4 text-muted-foreground" />
            Exploration graph
            <span className="font-mono text-xs font-normal text-muted-foreground">
              {mystery.nodes.length} nodes · {mystery.edges.length} edges
            </span>
          </div>
          <div className="hidden flex-wrap gap-x-3 gap-y-1 text-[10px] uppercase tracking-wide text-muted-foreground sm:flex">
            <span className={kindColor["forks-to"]}>fork</span>
            <span className={kindColor["leads-to"]}>leads</span>
            <span className={kindColor.supports}>supports</span>
            <span className={kindColor.undermines}>undermines</span>
          </div>
        </div>

        <div className="max-h-[min(70vh,720px)] space-y-8 overflow-y-auto p-4 sm:p-6">
          {levels.map((level, depth) => (
            <div key={depth} className="relative">
              <div className="mb-3 flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  depth {depth}
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div
                className={cn(
                  "grid gap-2.5",
                  level.length === 1 && "grid-cols-1",
                  level.length === 2 && "sm:grid-cols-2",
                  level.length >= 3 && "sm:grid-cols-2 xl:grid-cols-3"
                )}
              >
                {level.map((node) => {
                  const inbound = mystery.edges.filter((e) => e.to === node.id);
                  const isSelected = node.id === selectedId;
                  const onPath = path.has(node.id);

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => select(node.id)}
                      className={cn(
                        "group flex flex-col gap-2 rounded-lg border p-3.5 text-left transition-all",
                        "hover:border-foreground/30 hover:shadow-sm",
                        isSelected
                          ? "border-foreground bg-foreground text-background shadow-md"
                          : onPath
                            ? "border-foreground/40 bg-muted/60"
                            : "border-border bg-background"
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <NodeStatusBadge
                          status={node.status}
                          className={cn(isSelected && "border-background/30 bg-background/15 text-background")}
                        />
                        {typeof node.weight === "number" && (
                          <span
                            className={cn(
                              "font-mono text-[10px] tabular-nums",
                              isSelected ? "text-background/70" : "text-muted-foreground"
                            )}
                          >
                            w{node.weight}
                          </span>
                        )}
                      </div>
                      <span
                        className={cn(
                          "font-heading text-[15px] font-semibold leading-snug tracking-tight",
                          isSelected ? "text-background" : "text-foreground"
                        )}
                      >
                        {node.title}
                      </span>
                      <span
                        className={cn(
                          "line-clamp-2 text-[12.5px] leading-relaxed",
                          isSelected ? "text-background/75" : "text-muted-foreground"
                        )}
                      >
                        {node.summary}
                      </span>
                      {inbound.length > 0 && depth > 0 && (
                        <div
                          className={cn(
                            "mt-0.5 flex flex-wrap gap-1 border-t pt-2",
                            isSelected ? "border-background/20" : "border-border"
                          )}
                        >
                          {inbound.slice(0, 3).map((edge) => {
                            const onPathEdge = pathEdgeKeys.has(`${edge.from}→${edge.to}`);
                            return (
                              <span
                                key={`${edge.from}-${edge.to}-${edge.kind}`}
                                className={cn(
                                  "font-mono text-[9px] uppercase tracking-wide",
                                  isSelected
                                    ? "text-background/55"
                                    : onPathEdge
                                      ? kindColor[edge.kind]
                                      : "text-muted-foreground/80"
                                )}
                              >
                                ← {edge.label ?? edge.kind}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail pane — desktop */}
      <aside className="hidden min-h-[min(70vh,720px)] bg-card lg:block">
        <NodeDetail mystery={mystery} node={selected} onSelect={select} />
      </aside>

      {/* Detail — mobile sheet-ish panel */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            aria-label="Close detail"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative max-h-[85vh] overflow-hidden rounded-t-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Node detail
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setMobileOpen(false)}
                aria-label="Close"
              >
                <X className="size-4" />
              </Button>
            </div>
            <div className="max-h-[calc(85vh-3rem)] overflow-y-auto">
              <NodeDetail mystery={mystery} node={selected} onSelect={select} />
            </div>
          </div>
        </div>
      )}

      {/* Mobile: tap hint when nothing open */}
      <div className="lg:hidden">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setMobileOpen(true)}
        >
          Read selected node — {selected.title}
        </Button>
      </div>
    </div>
  );
}
