export type NodeStatus =
  | "root"
  | "open"
  | "active"
  | "promising"
  | "weak"
  | "dead-end"
  | "resolved";

export type EdgeKind =
  | "forks-to"
  | "supports"
  | "undermines"
  | "leads-to"
  | "alternative"
  | "updates";

export type MysteryDomain =
  | "identity"
  | "cryptography"
  | "history"
  | "astronomy"
  | "linguistics"
  | "science"
  | "other";

export type MysteryStatus = "open" | "contested" | "partially-resolved";

export interface Source {
  label: string;
  url?: string;
}

export interface ExplorationNode {
  id: string;
  title: string;
  summary: string;
  /** Longer prose for the detail panel */
  body: string;
  status: NodeStatus;
  /** Rough qualitative weight 0–100 when relevant */
  weight?: number;
  tags?: string[];
  sources?: Source[];
  findings?: string[];
  openQuestions?: string[];
}

export interface ExplorationEdge {
  from: string;
  to: string;
  label?: string;
  kind: EdgeKind;
}

export interface Mystery {
  slug: string;
  title: string;
  subtitle: string;
  domain: MysteryDomain;
  status: MysteryStatus;
  summary: string;
  /** Why this mystery belongs here rather than Math Lab */
  whyHere?: string;
  /** Optional deep-link into Math Lab for adjacent math problems */
  mathlabUrl?: string;
  mathlabLabel?: string;
  sourceConversation?: string;
  startedAt?: string;
  nodes: ExplorationNode[];
  edges: ExplorationEdge[];
  rootId: string;
  tags: string[];
}
