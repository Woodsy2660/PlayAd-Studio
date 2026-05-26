# KICKOFF.md — Phased Build Plan

Claude Code's first session should follow these phases in order. Do not skip ahead, do not parallelise. Each phase ends with a check-in.

---

## Phase 0 — Verify environment (2 minutes)

```bash
node --version    # expect 18.x or 20.x
npm --version     # expect 9+ or 10+
```

If Node is older than 18, stop and tell the user to upgrade. Vite 5 requires Node 18+.

---

## Phase 1 — Scaffold (10 minutes)

1. **Confirm the working directory** is the cleaned-out PlayAd-Studio repo on `main`.
2. **Verify the stage files are present:**
   - `CLAUDE.md` at root
   - `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html` at root
   - `Documentation/` folder with all five docs
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Create the source skeleton** (empty files, just so the structure exists):
   ```
   src/
     main.jsx
     App.jsx
     index.css
     context/DemoContext.jsx
     hooks/useCountUp.js
     components/layout/AppShell.jsx
     components/layout/Sidebar.jsx
     components/layout/TopBar.jsx
     components/phone/PhoneFrame.jsx
     components/phone/PhonePreview.jsx
     components/ui/Button.jsx
     components/ui/Card.jsx
     components/ui/Modal.jsx
     components/ui/Toast.jsx
     screens/TemplateGallery.jsx
     screens/BrandKit.jsx
     screens/Builder.jsx
     screens/PublishModal.jsx
     screens/Analytics.jsx
   ```
5. **Fill in `main.jsx`, `App.jsx`, and `index.css`** with the minimum to render "Hello PlayAd" on `/`.
6. **Run `npm run dev`** and confirm the page renders.

**Stop. Check in with the user before Phase 2.**

---

## Phase 2 — Routing, state, and shell (20 minutes)

1. **Implement `DemoContext.jsx`** per `Documentation/STATE.md` — reducer, provider, useDemo hook, sessionStorage persistence.
2. **Implement `App.jsx`** with React Router 7 setup, all five routes registered. Each route renders just a placeholder `<h1>Scene N</h1>` for now.
3. **Implement `AppShell.jsx`** — the persistent sidebar + topbar layout, wrapping `<Outlet />`.
4. **Implement `Sidebar.jsx`** and `TopBar.jsx` with the structure from `DESIGN_SYSTEM.md` and `SCREENS.md`. Use the PlayAd cube SVG inline.
5. **Style the shell** using Tailwind utilities mapped to the design tokens. Cream background, hairline borders, Inter font, no shadows on the shell itself.
6. **Verify** by clicking through each route — sidebar nav should highlight the active route.

**Stop. Check in.**

---

## Phase 3 — Build the five scenes (60–90 minutes)

Build them in order. After each scene, run the dev server and verify visually before moving on. Each scene maps 1:1 to its component file.

### Phase 3a — Scene 1: Template Gallery (10 min)
- Cards with placeholder thumbnails (use `bg-cream-200` rectangles for now)
- Filter chips
- Click → dispatch SELECT_TEMPLATE → navigate to `/brand`

### Phase 3b — Scene 2: Brand Kit (15 min)
- Two-column layout
- Form fields with local `useState` per input, committed to context on blur
- Logo upload zone (no real file picker — clicking populates the Mason logo)
- Colour picker (8-swatch popover)
- `<PhonePreview />` on the right, iframe with URL params
- Continue button → navigate to `/builder`

### Phase 3c — Scene 3: Builder (15 min)
- Three-pane workspace
- Left panel: layer list (static), tab toggle
- Centre: dotted grid background, phone frame
- Right panel: difficulty toggle, CTA textarea, palette, Publish button
- CTA textarea debounced 100ms → updates phone iframe

### Phase 3d — Scene 4: Publish Modal (15 min)
- Modal component (rendered inside Builder when `ui.publishModalOpen`)
- Four network rows with toggle switches
- Brand logos (simplified SVG, see assets below)
- Dynamic publish button label
- Success animation (pulse + check) → navigate to `/analytics`

### Phase 3e — Scene 5: Analytics (15 min)
- Toast component (sliding in from top-right)
- KPI strip with `useCountUp` hook
- Main chart (use SVG with stroke-dasharray animation, no chart library needed)
- Two-up grid: bar chart by network + funnel
- All numbers in JetBrains Mono with tabular-nums

**Stop. Check in after each sub-phase if any visual decision is ambiguous.**

---

## Phase 4 — Animations and transitions (20 minutes)

This is the polish that separates "demo" from "great demo."

1. **Page transitions** between routes using Framer Motion's `<AnimatePresence>` and a `motion.div` wrapper per scene.
2. **Stagger** the Scene 1 cards on mount.
3. **Phone iframe smooth re-key** in Scene 2 — opacity dip during URL param change.
4. **Modal enter/exit** in Scene 4 — backdrop fade + modal scale.
5. **`useCountUp`** hook in Scene 5 — ease-out over 1.6s, with `Intl.NumberFormat` for thousands.
6. **Chart line draw** via stroke-dasharray.
7. **Honour `prefers-reduced-motion`** — wrap all animations in a check.

Use the design system's motion tokens:
```css
--duration-fast: 160ms;
--duration-base: 240ms;
--duration-slow: 320ms;
--ease-out: cubic-bezier(0.2, 0, 0, 1);
```

Never exceed 480ms in product UI. Never use ease-in for entering elements.

---

## Phase 5 — Polish & dress rehearsal (30 minutes)

1. **Stitch HTMLs into `/public/stitch/`** — copy from the team's existing files. Confirm each loads correctly with URL params applied.
2. **Asset audit:**
   - Mason logo SVG at `/public/assets/mason-logo.svg`
   - PlayAd cube logo at `/public/assets/playad-cube.svg`
   - Thumbnail PNGs at `/public/assets/thumbs/*.png` (manual screenshot job, see SCREENS.md)
3. **Empty/error states:**
   - Phone iframe fallback image
   - Empty CTA placeholder text ("Type your call to action...")
4. **Accessibility ship-gate** (from DESIGN_SYSTEM.md §13.4):
   - Focus rings on every interactive element
   - 44×44 tap targets minimum
   - Labels on every form input
   - `prefers-reduced-motion` honoured
5. **Production build verification:**
   ```bash
   npm run build && npm run preview
   ```
   Open `http://localhost:4173/` and walk the full demo. Time it. Should land between 60 and 90 seconds.
6. **Record the Loom backup** per `DEMO_SCRIPT.md`.

---

## Phase 6 — Stop

When Phase 5 is complete, **stop adding features.** The temptation will be to add "just one more thing" — an AI chat, a settings page, a real game runtime. Resist.

The demo is the deliverable. Lock it. Commit. Tag the commit `v1.0-demo`. Walk away until presentation day.

If something genuinely needs to change after Phase 6 — a colour the marker hated, a tagline the team rewrote — make it a single focused PR with one commit. Don't refactor "while you're in there."

---

## Estimated total Claude Code time

| Phase | Time |
|-------|------|
| 0 — Verify | 2 min |
| 1 — Scaffold | 10 min |
| 2 — Shell | 20 min |
| 3 — Scenes | 60–90 min |
| 4 — Animations | 20 min |
| 5 — Polish | 30 min |
| **Total** | **~3 hours of focused work** |

Add 1 hour for unexpected debugging, design tweaks, and asset hunting. Plan a 4-hour block. Bring snacks.

---

## How to start

In Claude Code, after staging this folder in your repo:

```
> Read CLAUDE.md, then read all files in Documentation/. Confirm you understand the
> project scope, then begin Phase 0 of KICKOFF.md.
```

That's it. The phased plan handles the rest.
