import { ExternalLink, FlaskConical } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MathLabBanner({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <a
        href="https://mathlab.drummerduck.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
      >
        <FlaskConical className="size-3.5" />
        Math problems → Math Lab
        <ExternalLink className="size-3 opacity-50" />
      </a>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-muted/80 via-card to-card p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-foreground/[0.03]" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
            <FlaskConical className="size-4" />
          </span>
          <div className="space-y-1">
            <p className="font-heading text-sm font-semibold tracking-tight">
              Looking for Collatz, odd perfect numbers, or graph conjectures?
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Formal, computationally approachable math open problems live on{" "}
              <strong className="font-medium text-foreground">Math Lab</strong> — precise
              statements, honest status, attack plans. This site is for non-math (and
              cross-domain) mysteries with branching exploration graphs.
            </p>
          </div>
        </div>
        <a
          href="https://mathlab.drummerduck.com"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants(), "shrink-0 gap-1.5")}
        >
          Open Math Lab
          <ExternalLink className="size-3.5 opacity-70" />
        </a>
      </div>
    </div>
  );
}
