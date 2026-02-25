# All Calendar (MVP)

Premium-looking calendar MVP (Next.js App Router + TypeScript) that unifies:
- Economic events
- Political events
- Geographical events
- Moon cycles/phases
- Astrological events/transits (with confidence and quality disclaimers)

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- shadcn-style UI components (Button/Card/Dialog/Input/Badge)
- Local JSON cache store (`data/cache/events.json`)

## Design direction

- Glassmorphism UI: frosted translucent cards/modals/nav surfaces
- Soft gradient background + layered depth
- Subtle borders/highlights and restrained blur for readability/performance
- Mobile-responsive and accessible contrast

## Features delivered

1. Calendar month view with daily events
2. Categories: economic/political/geographical/moon/astrology
3. Event detail modal with description + source link + confidence/quality notes
4. In-repo seeded data layer from **2025-01-01 to now** (`data/cache/events.json`)
5. "Fetch updates" control with user-entered future horizon (days)
6. Source adapter architecture + normalization + dedupe
7. Source roadmap and migration strategy in `docs/SOURCES.md`

## Data architecture

- Common schema: `src/lib/types.ts` (`CalendarEvent`, `EventStore`)
- Source adapters: `src/lib/sources/*`
- Aggregation + dedupe + store IO: `src/lib/sources/index.ts`
- Dedupe strategy: stable `dedupeKey`, confidence preference on conflicts
- UTC-normalized dates (`YYYY-MM-DD`)

## API and scripts

### API
- `POST /api/fetch` with `{ "daysAhead": 30 }`
- Refreshes sources for `[today .. today + daysAhead]`
- Merges and writes to local cache

### Scripts
- `npm run data:history` → seed from `2025-01-01` to today
- `npm run data:range -- 2026-03-01 2026-06-01` → fetch custom window

## Run locally

```bash
npm install
npm run data:history
npm run dev
```

Then open <http://localhost:3000>

## Known limits (MVP)

- Economic events currently centered on FOMC calendar extraction
- Political feed currently uses Wikipedia current-events text extraction
- Astrology interpretations are intentionally labeled medium-confidence/subjective
- No user auth/multi-tenant persistence yet

## Roadmap

- Add richer economic releases + exact timestamps
- Add stronger political/geopolitical structured feeds
- Add filtering/search and agenda/list views
- Add tests for adapters and normalization invariants
- Add background scheduled fetch job
