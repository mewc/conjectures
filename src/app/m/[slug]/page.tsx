import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, MessageSquareQuote } from "lucide-react";
import { ExplorationGraph } from "@/components/exploration-graph";
import { MathLabBanner } from "@/components/mathlab-banner";
import { MysteryStatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { getAllSlugs, getMystery } from "@/lib/mysteries";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mystery = getMystery(slug);
  if (!mystery) return { title: "Not found" };
  return {
    title: mystery.title,
    description: mystery.summary,
  };
}

export default async function MysteryPage({ params }: Props) {
  const { slug } = await params;
  const mystery = getMystery(slug);
  if (!mystery) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/#mysteries"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        All mysteries
      </Link>

      <header className="max-w-3xl space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <MysteryStatusBadge status={mystery.status} />
          <Badge variant="outline" className="font-mono text-[10px] uppercase">
            {mystery.domain}
          </Badge>
          {mystery.startedAt && (
            <span className="font-mono text-[11px] text-muted-foreground">
              since {mystery.startedAt}
            </span>
          )}
        </div>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {mystery.title}
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {mystery.subtitle}
        </p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          <p className="max-w-3xl text-[15px] leading-[1.75] text-foreground/90">
            {mystery.summary}
          </p>
          {mystery.whyHere && (
            <p className="max-w-3xl border-l-2 border-border pl-4 text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Why here: </span>
              {mystery.whyHere}
            </p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {mystery.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-mono text-[10px] font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <aside className="space-y-3">
          {mystery.sourceConversation && (
            <a
              href={mystery.sourceConversation}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/25"
            >
              <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium">Source conversation</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Shared investigation that seeded this graph
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium">
                  Open source
                  <ExternalLink className="size-3 opacity-50" />
                </span>
              </div>
            </a>
          )}
          {mystery.mathlabUrl && (
            <a
              href={mystery.mathlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/25"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium">
                  {mystery.mathlabLabel ?? "Math Lab"}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Formal math open problems
                </p>
              </div>
            </a>
          )}
          <div className="rounded-xl border border-dashed border-border px-4 py-3 font-mono text-[11px] text-muted-foreground">
            {mystery.nodes.length} nodes · {mystery.edges.length} edges
            <br />
            click a node · share via #hash
          </div>
        </aside>
      </div>

      <section className="mt-10">
        <ExplorationGraph mystery={mystery} />
      </section>

      <section className="mt-12">
        <MathLabBanner />
      </section>
    </div>
  );
}
