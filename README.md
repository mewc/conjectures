# Conjectures

Branching **exploration graphs** for famous unsolved mysteries — identity, language, sky signals — not formal math statements.

Math open problems live on **[Math Lab](https://mathlab.drummerduck.com)**.

## What’s here

| Mystery | Domain | Seed |
|--------|--------|------|
| [Who is Satoshi Nakamoto?](src/lib/mysteries/satoshi.ts) | identity / code archaeology | [shared ChatGPT investigation](https://chatgpt.com/share/6a618775-5a44-83e8-87bb-d0def941277c) |
| [Voynich Manuscript](src/lib/mysteries/voynich.ts) | linguistics | cipher / language / hoax forks |
| [Wow! signal](src/lib/mysteries/wow-signal.ts) | astronomy | terrestrial / natural / SETI forks |

Each mystery is a graph of nodes (claims, corpora, biases, experiments) and edges (`forks-to`, `leads-to`, `supports`, `undermines`, `alternative`).

## Stack

- Next.js (App Router)
- Tailwind CSS + shadcn/ui
- Typed mystery data in `src/lib/mysteries/`

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
```

## Add a mystery

1. Create `src/lib/mysteries/<slug>.ts` implementing `Mystery` from `src/lib/types.ts`
2. Register it in `src/lib/mysteries/index.ts`
3. Link to Math Lab only when a formal math sibling exists

## Scope

- **Conjectures** — multi-fork open mysteries (authorship, manuscripts, signals, history)
- **Math Lab** — precise mathematical open problems with computational attack plans
