# Ortogonex — Belkhayate AI Trader

A full-stack AI-powered trading analysis app built entirely in English, using the **Belkhayate 3-indicator method** to analyze TradingView chart screenshots with GPT-4 vision.

## Run & Operate

- API Server: `pnpm --filter @workspace/api-server run dev`
- Frontend: `pnpm --filter @workspace/belkhayate-trader run dev`
- DB push: `pnpm --filter @workspace/db run push`
- Codegen: `pnpm --filter @workspace/api-spec run codegen`
- Required env: `DATABASE_URL`, `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY`, `SESSION_SECRET`, `PORT`, `BASE_PATH`

## Stack

- **Frontend**: React + Vite + Tailwind + Wouter (port 20412 → proxy `/`)
- **Backend**: Express 5 + Drizzle ORM + PostgreSQL (port 8080 → proxy `/api`)
- **AI**: OpenAI `gpt-5.2` vision for chart analysis; `gpt-4o-mini` for news AI commentary
- **Shared libs**: `@workspace/integrations-openai-ai-server`, `@workspace/api-client-react`, `@workspace/api-zod`

## Where things live

```
artifacts/
  api-server/src/
    lib/belkhayatePrompt.ts     — SOLO analysis prompt
    lib/octogonePrompt.ts       — OCTOGONE 8-market prompt
    lib/newsService.ts          — RSS + AI news analysis (OpenAI gpt-4o-mini)
    lib/marketStatusUtils.ts    — Market open/closed detection
    routes/analysis.ts          — SOLO/OCTOGONE/history endpoints
    routes/news.ts              — GET /api/news-page, POST /api/news-alert-commentary
  belkhayate-trader/src/
    pages/live.tsx              — Live analysis (SOLO + OCTOGONE, screen capture)
    pages/history.tsx           — Past analyses
    pages/stats.tsx             — Signal statistics dashboard
    pages/news.tsx              — Market Intelligence (news + AI impact on 8 markets)
    pages/seasonality.tsx       — Seasonal bias for 8 assets (30–50yr data)
    components/layout.tsx       — Sidebar nav + TradingSessionBlock
    components/TradingSessionBlock.tsx — Live session status (Sydney/Tokyo/London/NY)
    lib/tradingSessionUtils.ts  — Session open/close computation
    lib/marketStatusUtils.ts    — Market closed detection (frontend)
    hooks/useGeoSession.ts      — IP-based geo + timezone detection
```

## Architecture decisions

- Contract-first API: OpenAPI spec → generated Zod schemas + React Query hooks via orval
- News service uses RSS (Reuters, BBC, Al Jazeera, Fed, NYT) with 2-min cache + AI commentary per item
- Weekend detection: different AI prompt path (analyst summary instead of trade signals)
- Trading sessions computed purely from UTC clock + IANA timezone; refreshed every 60s
- All signals, labels, and UI text are in English — no French strings remain

## Product

- **Live**: Upload TradingView screenshot (SOLO) or share two screens (OCTOGONE) for 8-market inter-correlation analysis
- **History**: Searchable list of all past analyses with expandable details
- **Statistics**: Signal distribution charts, mode breakdown, ratio bars
- **News & Alerts**: Real-time macro/geopolitical news with AI-scored impact on GC/CL/ES/BTC/DX/ZN/HG/6J
- **Seasonality**: Historical seasonal bias matrix for 8 assets with month-by-month reliability stars
- **Sidebar**: Live trading session indicator (geo-detected timezone), month badge on Seasonality

## Gotchas

- `fast-xml-parser` must be installed in `api-server` for RSS parsing
- OpenAI import: `import { openai } from "@workspace/integrations-openai-ai-server"` (named export, not default)
- Do not run `pnpm dev` at root — use workflow restart or `pnpm --filter` per package
- News page first load can take 20–30s while AI processes all RSS items in parallel
