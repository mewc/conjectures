import Link from "next/link";
import { ExternalLink, GitFork } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md border border-border bg-card shadow-sm">
            <GitFork className="size-4 text-foreground" strokeWidth={1.75} />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-sm font-semibold tracking-tight">
              Conjectures
            </span>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              exploration graphs
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/#mysteries"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "text-muted-foreground"
            )}
          >
            Mysteries
          </Link>
          <Link
            href="/about"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "text-muted-foreground"
            )}
          >
            About
          </Link>
          <a
            href="https://mathlab.drummerduck.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
          >
            Math Lab
            <ExternalLink className="size-3 opacity-60" />
          </a>
        </nav>
      </div>
    </header>
  );
}
