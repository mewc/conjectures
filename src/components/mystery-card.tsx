import Link from "next/link";
import { ArrowUpRight, GitFork } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MysteryStatusBadge } from "@/components/status-badge";
import type { Mystery } from "@/lib/types";

export function MysteryCard({ mystery }: { mystery: Mystery }) {
  const forkCount = mystery.edges.filter(
    (e) => e.kind === "forks-to" || e.kind === "leads-to"
  ).length;

  return (
    <Link href={`/m/${mystery.slug}`} className="group block h-full">
      <Card className="h-full transition-colors hover:border-foreground/25 hover:bg-card/80">
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <MysteryStatusBadge status={mystery.status} />
            <Badge variant="outline" className="font-mono text-[10px] uppercase">
              {mystery.domain}
            </Badge>
            <span className="ml-auto flex items-center gap-1 text-[11px] text-muted-foreground">
              <GitFork className="size-3" />
              {forkCount} branches
            </span>
          </div>
          <CardTitle className="font-heading text-xl leading-snug tracking-tight group-hover:underline group-hover:underline-offset-4">
            {mystery.title}
          </CardTitle>
          <CardDescription className="text-[13.5px] leading-relaxed">
            {mystery.subtitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {mystery.summary}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {mystery.tags.slice(0, 4).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="font-mono text-[10px] font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
            Open graph
            <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
