import type { ExplorationEdge, ExplorationNode, Mystery } from "@/lib/types";

export function nodeMap(mystery: Mystery): Map<string, ExplorationNode> {
  return new Map(mystery.nodes.map((n) => [n.id, n]));
}

export function childrenOf(
  mystery: Mystery,
  nodeId: string
): { node: ExplorationNode; edge: ExplorationEdge }[] {
  const map = nodeMap(mystery);
  return mystery.edges
    .filter((e) => e.from === nodeId)
    .map((edge) => {
      const node = map.get(edge.to);
      if (!node) return null;
      return { node, edge };
    })
    .filter((x): x is { node: ExplorationNode; edge: ExplorationEdge } => x !== null);
}

export function parentsOf(
  mystery: Mystery,
  nodeId: string
): { node: ExplorationNode; edge: ExplorationEdge }[] {
  const map = nodeMap(mystery);
  return mystery.edges
    .filter((e) => e.to === nodeId)
    .map((edge) => {
      const node = map.get(edge.from);
      if (!node) return null;
      return { node, edge };
    })
    .filter((x): x is { node: ExplorationNode; edge: ExplorationEdge } => x !== null);
}

/** BFS levels from root for a simple tree-ish layout (multi-parent nodes may reappear). */
export function levelsFromRoot(mystery: Mystery): ExplorationNode[][] {
  const map = nodeMap(mystery);
  const root = map.get(mystery.rootId);
  if (!root) return [];

  const levels: ExplorationNode[][] = [];
  const seen = new Set<string>();
  let frontier = [root];
  seen.add(root.id);

  while (frontier.length > 0) {
    levels.push(frontier);
    const next: ExplorationNode[] = [];
    for (const n of frontier) {
      for (const { node: child } of childrenOf(mystery, n.id)) {
        if (!seen.has(child.id)) {
          seen.add(child.id);
          next.push(child);
        }
      }
    }
    frontier = next;
  }

  // Orphans (unreachable from root) — append as a final row
  const orphans = mystery.nodes.filter((n) => !seen.has(n.id));
  if (orphans.length) levels.push(orphans);

  return levels;
}

export function pathToRoot(mystery: Mystery, nodeId: string): string[] {
  const path: string[] = [nodeId];
  const seen = new Set<string>([nodeId]);
  let current = nodeId;

  // Prefer "leads-to" / "forks-to" parents when multiple
  for (let i = 0; i < 20; i++) {
    const parents = parentsOf(mystery, current);
    if (!parents.length) break;
    const preferred =
      parents.find((p) => p.edge.kind === "forks-to" || p.edge.kind === "leads-to") ??
      parents[0];
    if (seen.has(preferred.node.id)) break;
    path.unshift(preferred.node.id);
    seen.add(preferred.node.id);
    current = preferred.node.id;
    if (current === mystery.rootId) break;
  }

  return path;
}
