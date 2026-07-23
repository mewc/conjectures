import Link from "next/link";
import { ArrowRight, GitFork, Network, Telescope } from "lucide-react";
import { MysteryCard } from "@/components/mystery-card";
import { MathLabBanner } from "@/components/mathlab-banner";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { mysteries } from "@/lib/mysteries";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <section className="max-w-3xl space-y-6">
        <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-wider">
          open mysteries · branching inquiry
        </Badge>
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Explore the forks of unsolved problems
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
          Not a leaderboard of answers — a map of{" "}
          <em className="font-heading text-foreground not-italic">lines of attack</em>.
          Each mystery is a graph: classic hunts, neglected fossils, dead ends, and the
          next experiment worth running.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/m/satoshi-nakamoto"
            className={cn(buttonVariants({ size: "lg" }), "gap-1.5")}
          >
            Start with Satoshi
            <ArrowRight className="size-4 opacity-70" />
          </Link>
          <Link
            href="#mysteries"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Browse all
          </Link>
        </div>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: GitFork,
            title: "Forks, not essays",
            body: "Every node is a claim, bias, corpus, or experiment. Edges say whether it supports, undermines, or opens a branch.",
          },
          {
            icon: Network,
            title: "Honest weights",
            body: "Promising, weak, and dead-end statuses stay visible. Qualitative weights are rough priors — not a court verdict.",
          },
          {
            icon: Telescope,
            title: "Math lives next door",
            body: "Collatz, packing, and formal open problems are on Math Lab. This site keeps identity, language, and sky mysteries.",
          },
        ].map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="rounded-xl border border-border bg-card/60 p-5 shadow-sm"
          >
            <Icon className="mb-3 size-5 text-muted-foreground" strokeWidth={1.5} />
            <h2 className="font-heading text-base font-semibold tracking-tight">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <MathLabBanner />
      </section>

      <section id="mysteries" className="mt-16 scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              Active explorations
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {mysteries.length} graphs · more forks welcome
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mysteries.map((m) => (
            <MysteryCard key={m.slug} mystery={m} />
          ))}
        </div>
      </section>

      <section className="mt-16 max-w-2xl space-y-3 border-t border-border pt-10">
        <h2 className="font-heading text-lg font-semibold tracking-tight">
          Why graphs?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Unsolved problems rarely die from one clever take. They die (or stay alive)
          through structured exploration: which assumptions are load-bearing, which
          corpora exist, which searches nobody ran. Conjectures is a place to keep that
          branching visible — starting with a code-archaeology reread of the Satoshi
          hunt, then Voynich and the Wow! signal as parallel patterns of inquiry.
        </p>
        <Link
          href="/about"
          className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
        >
          How this works
          <ArrowRight className="size-3.5 opacity-60" />
        </Link>
      </section>
    </div>
  );
}
