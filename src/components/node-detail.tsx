import { ExternalLink, HelpCircle, Lightbulb, Link2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { NodeStatusBadge } from "@/components/status-badge";
import type { ExplorationEdge, ExplorationNode, Mystery } from "@/lib/types";
import { childrenOf, parentsOf } from "@/lib/graph";
import { cn } from "@/lib/utils";

function WeightBar({ weight }: { weight: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
        <span>Qualitative weight</span>
        <span className="font-mono tabular-nums text-foreground">{weight}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-foreground/80 transition-all"
          style={{ width: `${Math.min(100, Math.max(0, weight))}%` }}
        />
      </div>
    </div>
  );
}

function EdgeChip({
  label,
  kind,
  onClick,
}: {
  label: string;
  kind: ExplorationEdge["kind"];
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 text-left text-xs transition-colors hover:border-foreground/30 hover:bg-muted/50",
        kind === "undermines" && "border-orange-500/30",
        kind === "supports" && "border-emerald-500/30"
      )}
    >
      <span className="font-mono text-[10px] uppercase text-muted-foreground">
        {kind}
      </span>
      <span className="truncate font-medium">{label}</span>
    </button>
  );
}

export function NodeDetail({
  mystery,
  node,
  onSelect,
}: {
  mystery: Mystery;
  node: ExplorationNode;
  onSelect: (id: string) => void;
}) {
  const parents = parentsOf(mystery, node.id);
  const children = childrenOf(mystery, node.id);
  const paragraphs = node.body.split("\n\n").filter(Boolean);

  return (
    <div className="flex h-full flex-col">
      <div className="space-y-3 border-b border-border p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <NodeStatusBadge status={node.status} />
          {node.tags?.map((t) => (
            <Badge key={t} variant="secondary" className="font-mono text-[10px] font-normal">
              {t}
            </Badge>
          ))}
        </div>
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-balance">
          {node.title}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{node.summary}</p>
        {typeof node.weight === "number" && <WeightBar weight={node.weight} />}
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
        <div className="space-y-3">
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-[14.5px] leading-[1.7] text-foreground/90 whitespace-pre-wrap"
            >
              {p}
            </p>
          ))}
        </div>

        {node.findings && node.findings.length > 0 && (
          <section className="space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Lightbulb className="size-3.5" />
              Findings
            </h3>
            <ul className="space-y-2">
              {node.findings.map((f) => (
                <li
                  key={f}
                  className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-sm leading-relaxed"
                >
                  {f}
                </li>
              ))}
            </ul>
          </section>
        )}

        {node.openQuestions && node.openQuestions.length > 0 && (
          <section className="space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <HelpCircle className="size-3.5" />
              Open questions
            </h3>
            <ul className="space-y-2">
              {node.openQuestions.map((q) => (
                <li
                  key={q}
                  className="rounded-lg border border-sky-500/20 bg-sky-500/5 px-3 py-2 text-sm leading-relaxed"
                >
                  {q}
                </li>
              ))}
            </ul>
          </section>
        )}

        {node.sources && node.sources.length > 0 && (
          <section className="space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Link2 className="size-3.5" />
              Sources
            </h3>
            <ul className="space-y-1.5">
              {node.sources.map((s) => (
                <li key={s.label}>
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
                    >
                      {s.label}
                      <ExternalLink className="size-3 opacity-50" />
                    </a>
                  ) : (
                    <span className="text-sm">{s.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <Separator />

        {(parents.length > 0 || children.length > 0) && (
          <section className="space-y-4">
            {parents.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Upstream
                </h3>
                <div className="flex flex-wrap gap-2">
                  {parents.map(({ node: p, edge }) => (
                    <EdgeChip
                      key={`${edge.from}-${edge.to}-${edge.kind}`}
                      label={p.title}
                      kind={edge.kind}
                      onClick={() => onSelect(p.id)}
                    />
                  ))}
                </div>
              </div>
            )}
            {children.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Downstream forks
                </h3>
                <div className="flex flex-wrap gap-2">
                  {children.map(({ node: c, edge }) => (
                    <EdgeChip
                      key={`${edge.from}-${edge.to}-${edge.kind}`}
                      label={edge.label ? `${edge.label}: ${c.title}` : c.title}
                      kind={edge.kind}
                      onClick={() => onSelect(c.id)}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
