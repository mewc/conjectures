import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/30">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="max-w-md space-y-2">
          <p className="font-heading text-sm font-semibold tracking-tight">Conjectures</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Branching explorations of unsolved mysteries — identity, history, language,
            sky. Math open problems live on{" "}
            <a
              href="https://mathlab.drummerduck.com"
              className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Math Lab
              <ExternalLink className="size-3" />
            </a>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <Link href="/about" className="hover:text-foreground">
            About
          </Link>
          <a
            href="https://mathlab.drummerduck.com"
            className="hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            Math Lab
          </a>
        </div>
      </div>
    </footer>
  );
}
