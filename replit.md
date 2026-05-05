# Ortogonex — Belkhayate AI Trader

## Project Overview

A full-stack AI-powered trading analysis app built entirely in English, using the **Belkhayate 3-indicator method** to analyze TradingView chart screenshots with GPT-4 vision.

## Architecture

### Monorepo Structure (pnpm workspaces)

```
artifacts/
  api-server/        — Express 5 + Drizzle ORM backend (port 8080 → proxy /api)
  belkhayate-trader/ — React + Vite frontend (port 20412 → proxy /)
lib/
  api-spec/          — OpenAPI spec + orval codegen config
  api-zod/           — Generated Zod schemas from OpenAPI spec
  api-client-react/  — Generated React Query hooks from OpenAPI spec
  db/                — Drizzle ORM schema + migrations
  integrations-openai-ai-server/ — OpenAI client (Replit AI integrations proxy)
```

### Frontend (React + Vite + Tailwind)

- **Dark terminal aesthetic**: deep navy background (`222 47% 4%`), primary blue `230 100% 55%`
- **Routes**: `/live` (default), `/history`, `/stats`
- **Pages**:
  - `Live`: SOLO mode (single chart upload) and OCTOGONE mode (two screenshots, 8 markets)
  - `History`: Searchable list of all past analyses with expandable details
  - `Statistics`: Signal distribution charts, mode breakdown, ratio bars

### Backend (Express 5)

Key REST endpoints:
- `POST /api/analysis/analyze` — SOLO chart analysis (single image, Belkhayate method)
- `POST /api/analysis/octogone` — OCTOGONE inter-market analysis (two images, 8 markets)
- `GET /api/analysis/history` — List past analyses
- `GET /api/analysis/history/:id` — Single analysis record
- `DELETE /api/analysis/history/:id` — Delete analysis
- `GET /api/analysis/stats` — Signal statistics

WebSocket endpoints (for real-time streaming, future use):
- `WS /api/analysis/live` — SOLO streaming analysis
- `WS /api/analysis/octogone` — OCTOGONE streaming analysis

### AI Integration

- **Model**: `gpt-5.2` with vision (via Replit AI integrations proxy)
- **SOLO prompt**: 6-step Belkhayate algorithm — Energy → Direction → Pivots → Cross-confirmation → Trade plan → Synthesis
- **OCTOGONE prompt**: 7-step inter-market analysis — Local per-market analysis → 3 proprietary vectors (I1/I2/I3) → Macro regime → Leader → Coherence → Lagging tentacles → Divergences → Best trade

All AI signals in English: BUY / SELL / WAIT / NO_SIGNAL

### Database (PostgreSQL via Drizzle ORM)

Table: `analyses`
- `id`, `signal`, `asset`, `timeframe`, `synthesis`, `raw_analysis`
- `image_base64`, `energy_state`, `direction_trend`, `nearest_pivot`
- `entry`, `stop_loss`, `tp1`, `tp2`, `mode` (SOLO/OCTOGONE), `session_id`
- `created_at`

## Key Files

| File | Purpose |
|------|---------|
| `artifacts/api-server/src/lib/belkhayatePrompt.ts` | English SOLO analysis system prompt |
| `artifacts/api-server/src/lib/octogonePrompt.ts` | English OCTOGONE 8-market prompt |
| `artifacts/api-server/src/routes/analysis.ts` | All analysis REST routes |
| `artifacts/api-server/src/lib/liveAnalysisWs.ts` | SOLO WebSocket handler |
| `artifacts/api-server/src/lib/octogoneAnalysisWs.ts` | OCTOGONE WebSocket handler |
| `artifacts/belkhayate-trader/src/pages/live.tsx` | Live analysis UI (SOLO + OCTOGONE) |
| `artifacts/belkhayate-trader/src/pages/history.tsx` | Analysis history page |
| `artifacts/belkhayate-trader/src/pages/stats.tsx` | Statistics dashboard |
| `artifacts/belkhayate-trader/src/components/signal-badge.tsx` | Signal badge (BUY/SELL/WAIT) |
| `artifacts/belkhayate-trader/src/components/analysis-result-card.tsx` | Full analysis result display |

## Running Locally

Both services start automatically via workflows:
- API Server: `pnpm --filter @workspace/api-server run dev`
- Frontend: `pnpm --filter @workspace/belkhayate-trader run dev`

Database schema push: `pnpm --filter @workspace/db run push`
Codegen: `pnpm --filter @workspace/api-spec run codegen`

## Environment Variables

- `DATABASE_URL` — PostgreSQL connection string (auto-provisioned)
- `AI_INTEGRATIONS_OPENAI_BASE_URL` — Replit AI proxy base URL
- `AI_INTEGRATIONS_OPENAI_API_KEY` — Replit AI proxy key
- `SESSION_SECRET` — Express session secret
- `PORT` — Service port (injected by artifact runner)
- `BASE_PATH` — Frontend base path (injected by artifact runner)
