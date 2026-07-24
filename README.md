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

## Deploy (Railway, git-driven)

Production is **[Railway](https://railway.com/project/693b8fce-21f1-4ee4-917f-25b95f938b0a)** in the `drummerduck` workspace.

| | |
|--|--|
| Project | `conjectures` |
| Service | `web` |
| Source | [`mewc/conjectures`](https://github.com/mewc/conjectures) `@main` |
| URL | https://web-production-b875a.up.railway.app |
| PR environments | enabled |

**How to ship:** merge or push to `main` — Railway builds from the GitHub repo (not from local `railway up`). Config lives in `railway.toml` plus service settings (Railpack, `npm start`, `/` healthcheck).

```bash
# linked locally for logs / vars / domain only
railway status
railway logs --service web --lines 100
```

## Add a mystery

1. Create `src/lib/mysteries/<slug>.ts` implementing `Mystery` from `src/lib/types.ts`
2. Register it in `src/lib/mysteries/index.ts`
3. Link to Math Lab only when a formal math sibling exists

## Scope

- **Conjectures** — multi-fork open mysteries (authorship, manuscripts, signals, history)
- **Math Lab** — precise mathematical open problems with computational attack plans
