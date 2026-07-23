import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { MathLabBanner } from "@/components/mathlab-banner";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "About",
  description:
    "What Conjectures is for, how exploration graphs work, and how this site relates to Math Lab.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-wider">
        about
      </Badge>
      <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight">
        About Conjectures
      </h1>
      <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-foreground/90">
        <p>
          <strong className="font-semibold text-foreground">Conjectures</strong> is a
          small site for mapping lines of exploration on famous unsolved mysteries —
          the kind that are not (only) formal mathematical statements.
        </p>
        <p>
          Math open problems with precise statements and computational attack plans live
          on{" "}
          <a
            href="https://mathlab.drummerduck.com"
            className="inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Math Lab
            <ExternalLink className="size-3.5 opacity-60" />
          </a>
          . This site is the sibling for identity forensics, historical riddles,
          undeciphered texts, stubborn sky signals, and other multi-fork open questions.
        </p>
        <h2 className="pt-2 font-heading text-xl font-semibold tracking-tight">
          Exploration graphs
        </h2>
        <p>
          Each mystery is a graph of <em>nodes</em> (claims, corpora, biases, candidate
          explanations, experiments) and <em>edges</em> (forks-to, leads-to, supports,
          undermines, alternative). Status labels are honest about uncertainty:
          promising, weak, open, dead end, settled.
        </p>
        <p>
          Weights are qualitative priors from the written exploration — not probabilities
          you should bet the house on. The point is to keep structure visible when
          discourse collapses into celebrity ranking or vibes.
        </p>
        <h2 className="pt-2 font-heading text-xl font-semibold tracking-tight">
          Where the first graph came from
        </h2>
        <p>
          The Satoshi graph is distilled from a shared investigation into code archaeology
          versus the cypherpunk suspect canon — marketplace fossils in early Bitcoin, the
          MinGW/wxWidgets stack fingerprint, and why closed-set stylometry is the wrong
          experiment. Source conversation:{" "}
          <a
            href="https://chatgpt.com/share/6a618775-5a44-83e8-87bb-d0def941277c"
            className="font-medium underline-offset-4 hover:underline break-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            chatgpt.com/share/6a618775-…
          </a>
          .
        </p>
        <p>
          Voynich and the Wow! signal are companion graphs: same pattern of inquiry
          (constraints → forks → negative evidence → next experiment), different domains.
        </p>
        <h2 className="pt-2 font-heading text-xl font-semibold tracking-tight">
          Scope boundary
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <span className="text-foreground/90">
              Math Lab — Collatz, packing, graph conjectures, formal statements
            </span>
          </li>
          <li>
            <span className="text-foreground/90">
              Conjectures — authorship, manuscripts, signals, historical open cases
            </span>
          </li>
        </ul>
      </div>

      <div className="mt-10">
        <MathLabBanner />
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        <Link href="/" className="font-medium text-foreground underline-offset-4 hover:underline">
          ← Back to explorations
        </Link>
      </p>
    </div>
  );
}
