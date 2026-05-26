# CLAUDE.md — PlayAd Studio Demo

Read this file fully before doing anything else. Then read every file in `Documentation/` in this order: `DESIGN_SYSTEM.md` → `SCREENS.md` → `STATE.md` → `DEMO_SCRIPT.md` → `KICKOFF.md`.

---

## What we are building

PlayAd Studio is a self-serve platform where small businesses build interactive "playable" ads without code. This repo is the **presentation demo** for INFS2030 Digital Business at the University of Sydney — not production software.

The deliverable is a single 60–90 second click-through that walks the audience through **one tradie case study (Mason & Co. Bricklayers)** going from blank workspace to a published, analytics-tracked playable ad. Five scenes, scripted, deterministic, presentation-safe.

If a feature does not serve the 60–90 second demo, it does not belong in this codebase.

---

## The five scenes

| # | Route | Purpose | Duration |
|---|-------|---------|----------|
| 1 | `/templates` | Pick "Stack" template, "Trades" vertical | 10s |
| 2 | `/brand` | Upload Mason logo, palette auto-applies, phone preview rebrands live | 15s |
| 3 | `/builder` | Three-pane workspace; prompt the scripted Builder Agent (or edit copy by hand); phone updates instantly | 15s |
| 4 | `/publish` | Modal opens; toggle Meta + Google; hit publish | 15s |
| 5 | `/analytics` | "Live in 2 networks" toast → dashboard with metrics animating from 0 to final values | 20s |

A decorative auth intro precedes the five scenes: `/welcome` → `/login` → `/templates` (~7s, no real auth — see the out-of-scope note below).

Full specs in `Documentation/SCREENS.md`. Voiceover and click-by-click beats in `Documentation/DEMO_SCRIPT.md`.

---

## Tech stack — LOCKED

Do not add, remove, or upgrade these without explicit permission. Version drift broke the last attempt.

```
react             18.3.1
react-dom         18.3.1
react-router-dom  7.1.5         (v7, not v6 — useNavigate, not useNavigation)
framer-motion     12.0.0
lucide-react      0.475.0
tailwindcss       3.4.17        (v3 — PostCSS pipeline, NOT @tailwindcss/vite)
vite              5.4.11
@vitejs/plugin-react  4.3.4
postcss           8.4.49
autoprefixer      10.4.20
```

State is **React Context + useReducer**. No Redux, no Zustand, no Jotai. One context, one reducer, one provider. See `Documentation/STATE.md`.

---

## What is explicitly OUT of scope

- ❌ **No backend.** No Express, no serverless functions, no fetch calls to anything.
- ❌ **No *live* Anthropic API.** No network calls, no API keys. The Builder Agent in Scene 3 is **scripted** — keyword matching + a faked streaming reveal, 100% local and deterministic. This is not the old API-calling agent; it carries none of its risk. See `Documentation/AGENT.md`.
- ❌ **No *real* authentication.** The `/welcome` and `/login` screens are **decorative theatre** — pre-filled credentials, no auth check, no backend, no `ProtectedRoute`, no user accounts. "Sign in" just `navigate('/templates')`, and every scene stays directly reachable by URL. See `Documentation/AUTH_FLOW_MOCKUP.html`.
- ❌ **No real playable ad runtime.** The phone preview loads pre-baked HTML mockups from `/public/stitch/` via iframe. We are not building a game engine.
- ❌ **No persistence beyond sessionStorage.** No localStorage, no IndexedDB, no remote DB.
- ❌ **No analytics SDK.** Mixpanel, PostHog, GA — none. The "analytics dashboard" in Scene 5 displays hardcoded numbers that animate in.
- ❌ **No tests.** This is a 60-second demo, not a long-lived product. Time spent on tests is time not spent on visual polish.
- ❌ **No TypeScript.** Plain JSX. Faster iteration, fewer build errors mid-presentation.

If you find yourself reaching for any of the above, stop and ask.

---

## File structure (target)

```
playad-studio-demo/
├── CLAUDE.md                    ← you are here
├── README.md
├── package.json                 ← pinned, do not modify
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── .env.example                 ← empty, no API keys needed
├── .gitignore
├── Documentation/
│   ├── DESIGN_SYSTEM.md         ← brand tokens, components, type
│   ├── SCREENS.md               ← per-scene layout + animation specs
│   ├── STATE.md                 ← context shape + reducer actions
│   ├── DEMO_SCRIPT.md           ← voiceover + interaction beats
│   ├── KICKOFF.md               ← phased build plan for first session
│   └── AGENT.md                 ← scripted Builder Agent reference (Scene 3)
├── public/
│   ├── stitch/                  ← pre-built playable mockups (HTML)
│   │   ├── mason-bricks.html    (Mason & Co. Bricklayers)
│   │   ├── bondi-grind.html     (coffee shop, backup case)
│   │   ├── maison-crumb.html    (cake, reference)
│   │   ├── stack-burger.html
│   │   └── sutherland-hw.html
│   └── assets/
│       ├── mason-logo.svg
│       └── playad-cube.svg
└── src/
    ├── main.jsx
    ├── App.jsx                  ← router, provider, route definitions only
    ├── index.css                ← Tailwind directives + CSS custom props
    ├── context/
    │   └── DemoContext.jsx      ← single source of truth
    ├── data/
    │   └── agentScripts.js      ← scripted agent: triggers, replies, mutations
    ├── hooks/
    │   ├── useCountUp.js        ← for Scene 5 animated metrics
    │   └── useStreamedResponse.js ← word-by-word reveal for the agent
    ├── components/
    │   ├── layout/
    │   │   ├── AppShell.jsx     ← sidebar + topbar wrapper
    │   │   ├── Sidebar.jsx
    │   │   └── TopBar.jsx
    │   ├── phone/
    │   │   ├── PhoneFrame.jsx   ← iPhone-style frame
    │   │   └── PhonePreview.jsx ← embeds the Stitch HTML via iframe, passes brand vars
    │   ├── agent/
    │   │   ├── AgentPanel.jsx   ← Scene 3 chat drawer
    │   │   └── AgentMessage.jsx ← one chat bubble (+ streaming cursor)
    │   └── ui/
    │       ├── Button.jsx
    │       ├── Modal.jsx
    │       └── Toast.jsx
    └── screens/
        ├── Welcome.jsx          ← decorative splash (/welcome)
        ├── Login.jsx            ← decorative login (/login)
        ├── TemplateGallery.jsx  ← Scene 1
        ├── BrandKit.jsx         ← Scene 2
        ├── Builder.jsx          ← Scene 3
        ├── PublishModal.jsx     ← Scene 4 (modal over Builder)
        └── Analytics.jsx        ← Scene 5
```

---

## Commands

```bash
npm install        # one-time, after cloning
npm run dev        # http://localhost:5173, hot reload
npm run build      # static build to /dist
npm run preview    # serve /dist locally to verify the production build
```

There is intentionally no `npm test`, no `npm run lint:fix`, no `npm run deploy`. Add them only if asked.

---

## Demo-critical rules

These exist because the previous build broke during testing. Do not violate them.

1. **No `position: fixed` without a fallback for screen recording.** Loom + macOS occasionally clip fixed elements. Use absolute positioning inside a relative parent.
2. **No `console.log` in shipped code.** A console error during the presentation looks like the app is broken even when it isn't.
3. **Every animation must complete in under 600ms.** Anything longer makes the demo drag. Use Framer Motion's `transition={{ duration: 0.24 }}` as the default.
4. **Every route must be reachable directly via URL.** The presenter may need to jump straight to `/analytics` if Scene 1–4 are skipped for time. No flow-state gating between scenes.
5. **Honour `prefers-reduced-motion`.** If the audience screen has it on, the demo still works, just instantly.
6. **No hot-reload mid-demo.** Run `npm run preview` from the production build during the actual presentation, not `npm run dev`. HMR can cause flashes.
7. **The phone iframe must have a fallback.** If `mason-bricks.html` fails to load, show a static screenshot. Never a white box.
8. **All state is in-memory + sessionStorage.** Page refresh during the demo must preserve the user's progress through the five scenes.

---

## How Claude Code should work in this repo

- **Read first, write second.** Before editing any file, read its current content and the relevant doc in `Documentation/`.
- **One scene at a time.** Don't try to scaffold all five screens in one batch. Build Scene 1, get it running, then move on. See `Documentation/KICKOFF.md` for the phased plan.
- **Ask before adding dependencies.** The stack is locked. If you genuinely need a new package, surface it as a question first.
- **Match the design system exactly.** Colours, spacing, radii, shadows, type — all defined in `Documentation/DESIGN_SYSTEM.md` and `tailwind.config.js`. Don't invent new tokens.
- **No commented-out code.** Delete it. Git is the history.
- **No `TODO:` comments.** If it needs to be done, do it. If it doesn't, don't note it.

---

## Reference: what each Documentation file covers

| File | What you'll find |
|------|------------------|
| `DESIGN_SYSTEM.md` | Brand foundations, colour tokens (Cobalt accent on cream canvas), Inter type scale, spacing, radii, shadows, component anatomy, page archetypes. The visual rulebook. |
| `SCREENS.md` | Per-scene specs: layout, components used, state reads/writes, animation tokens, exit transitions. |
| `STATE.md` | The DemoContext shape, reducer actions, where each piece of state is read and written across the five scenes. |
| `DEMO_SCRIPT.md` | The voiceover script, timing per scene, exact click sequence the presenter performs, backup-Loom plan. |
| `KICKOFF.md` | Phased build plan for the first Claude Code session. Phase 1 = scaffold, Phase 2 = routing + state, Phase 3 = scenes, Phase 4 = animations, Phase 5 = polish. |

---

## Status check

Before starting any work, confirm out loud:
- "I've read CLAUDE.md and all five Documentation files."
- "I understand this is a demo, not production."
- "I will not add deps, will not add a backend, will not bring back the AI agent."
- "I will build one scene at a time, in the order described in KICKOFF.md."

Then begin Phase 1.
