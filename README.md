# PlayAd Studios — Demo

Five-scene click-through demo for the INFS2030 Digital Business presentation. Walks the audience through one tradie case study (Mason & Co. Bricklayers) from blank workspace to a published, analytics-tracked playable ad in about 70 seconds.

This is presentation software, not production software. The full scope, principles, and constraints live in [`CLAUDE.md`](./CLAUDE.md).

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

For the presentation, always use the production build, never the dev server:

```bash
npm run build
npm run preview      # http://localhost:4173
```

## Stack

React 18 · Vite 5 · Tailwind 3.4 · React Router 7 · Framer Motion 12 · Lucide icons. State via `React.useReducer` in a single context.

No backend. No authentication. No external APIs.

## Project structure

See [`CLAUDE.md`](./CLAUDE.md) for the full file layout.

Key directories:
- `src/screens/` — one file per scene
- `src/components/` — layout, phone preview, UI primitives
- `src/context/` — DemoContext (state)
- `public/stitch/` — pre-built playable HTML mockups loaded into the phone preview via iframe
- `Documentation/` — design system, screen specs, state shape, demo script, kickoff plan

## Demo flow

`/templates` → `/brand` → `/builder` → `/builder` (with Publish modal) → `/analytics`

Every route is independently reachable. State persists in sessionStorage so a refresh mid-demo doesn't break the flow.

## Working on this

Read [`CLAUDE.md`](./CLAUDE.md) and every file in [`Documentation/`](./Documentation/) before making changes. The build plan in `Documentation/KICKOFF.md` is the authoritative source for order of operations.

## Authors

Group 12, INFS2030 Digital Business, University of Sydney, Semester 1 2026.
