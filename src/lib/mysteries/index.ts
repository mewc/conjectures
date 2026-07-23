import type { Mystery } from "@/lib/types";
import { satoshi } from "./satoshi";
import { voynich } from "./voynich";
import { wowSignal } from "./wow-signal";

export const mysteries: Mystery[] = [satoshi, voynich, wowSignal];

export function getMystery(slug: string): Mystery | undefined {
  return mysteries.find((m) => m.slug === slug);
}

export function getAllSlugs(): string[] {
  return mysteries.map((m) => m.slug);
}

export { satoshi, voynich, wowSignal };
