# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build (also type-checks)
npm run lint     # ESLint
```

No test suite is configured yet.

## Architecture

This is a Next.js 15 App Router project (Node 18 compatible — Next.js 16+ requires Node 20+).

**API routes** in `src/app/api/` act as server-side proxies to keep API keys out of the client:
- `/api/weather?city=<name>` — proxies OpenWeatherMap; requires `OPENWEATHERMAP_API_KEY` in `.env.local`
- `/api/quotes` — proxies quotable.io; no key needed

**Components** in `src/components/` are all `"use client"` widgets that fetch from the API routes above:
- `WeatherWidget` — manages its own city search state and fetches on mount + form submit
- `QuoteWidget` — fetches on mount with a manual refresh button
- `TaskList` — fully client-side; reads/writes `localStorage` under key `dashboard-tasks`; uses a `mounted` guard to avoid SSR/hydration mismatch

**Shared types** (`WeatherData`, `QuoteData`, `Task`) live in `src/types/index.ts` and are imported by both components and API routes.

The main page (`src/app/page.tsx`) is a server component that simply composes the three widgets into a responsive grid.
