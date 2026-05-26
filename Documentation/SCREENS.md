# SCREENS.md — Five-Scene Demo Specs

Each scene is a single React route, a single component file in `src/screens/`, and a single state transition. Layouts here are normative — match them.

All colour, spacing, radii, and type tokens reference `DESIGN_SYSTEM.md`. State references `STATE.md`.

---

## Scene 0 — Welcome + Login (decorative auth)

Two full-bleed screens that open the demo **before** `/templates`. They sit **outside** `<AppShell>` — no sidebar, no topbar. Pure theatre: no auth check, no backend, no `ProtectedRoute`; every later route stays directly reachable by URL. Full mockup in `Documentation/AUTH_FLOW_MOCKUP.html`.

**`/welcome`** — centred splash over `cream-100` with soft radial gradients (Cobalt from top, Teal from bottom) and four decorative brand-hued `Sparkles` at 50% opacity. `playad-logo.png` (96px) + "PlayAd Studios" wordmark, a 56px Display headline, a one-line sub, a Cobalt **"Let's create"** button → `/login`, and a "Sign in to your workspace" text link.

**`/login`** — centred card (max-width 440px, `cream-50`, `shadow-warm-xl`, radius `xl`): `playad-logo.png` (44px) + wordmark, "Welcome back, Sarah" (H3), pre-filled email + password (password has a working show/hide `Eye` toggle), a pre-checked "Keep me signed in", "Forgot password?" link, a full-width Cobalt **"Sign in"** button → `/templates`, and a "Start free trial" footer link. **Credentials are pre-filled so the presenter never types.**

Both screens fade/slide in on mount and honour `prefers-reduced-motion`.

---

## Common chrome (scenes 1–5)

Every scene except the modal in Scene 4 sits inside `<AppShell>`, which provides:

- **Left sidebar** (240px wide, `cream-200` background, `cream-300` right border):
  - PlayAd Studios logo + wordmark (top)
  - Nav: Templates, Builder, Analytics, Campaigns, Audiences (Lucide icons, 16px stroke 1.75)
  - The current scene's route is the active nav item (Cobalt left rail + `blue-50` bg + `blue-600` text)
- **Top bar** (56px tall, `cream-100` bg, hairline `cream-300` bottom border):
  - Breadcrumb left (`Templates › Stack › Trades`)
  - Right: "Save status" pill (mint dot + "All changes saved") · avatar with initials "SM" (Sarah Mason)

The shell does NOT change between scenes. Only the main canvas area swaps.

---

## Scene 1 — Template Gallery (`/templates`)

**Goal:** show that PlayAd has a library of mechanics and verticals, picked in seconds.

**Layout** (main canvas):

```
┌─────────────────────────────────────────────────────────────┐
│ H1: Choose a template                                       │
│ Body: Start with a proven mechanic, customise to your brand │
├─────────────────────────────────────────────────────────────┤
│ Mechanic filter chips: [All] [Stack✓] [Match] [Spin] [...]  │
│ Vertical filter chips: [All] [Trades✓] [Hospitality] [...]  │
├─────────────────────────────────────────────────────────────┤
│ Grid, 3 columns, gap 24px:                                  │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐                      │
│ │ Stack —  │ │ Stack —  │ │ Stack —  │                      │
│ │ Bricks   │ │ Bakery   │ │ Burger   │                      │
│ │ [thumb]  │ │ [thumb]  │ │ [thumb]  │                      │
│ │ Mason &  │ │ Maison   │ │ Stack    │                      │
│ │ Co.      │ │ Crumb    │ │ Burger   │                      │
│ │ ✓ Select │ │ Select   │ │ Select   │                      │
│ └──────────┘ └──────────┘ └──────────┘                      │
└─────────────────────────────────────────────────────────────┘
```

**Template card anatomy** (each, 280×360px):
- Top: thumbnail (240×180, `radius-md`, fills with a static image of the corresponding Stitch mockup — pre-rendered PNG screenshot from `/public/assets/thumbs/`)
- Padding 16px
- Eyebrow: mechanic name ("STACK") in 11px Eyebrow style, `ink-500`
- H4: template name ("Bricks", "Bakery Tier", "Burger Stack")
- Body sm: case study name in `ink-700` ("Mason & Co. Bricklayers")
- Bottom: Select button (full width, secondary variant by default)
- On hover: `--shadow-md`, translateY(-2px), 160ms
- Selected state: 2px `blue-500` border (replaces the 1px `cream-300`), Cobalt check icon in top-right corner, button switches to primary

**State writes:**
- On Select click → `dispatch({ type: 'SELECT_TEMPLATE', template: 'stack-bricks', vertical: 'trades' })`
- Then `navigate('/brand')` after a 200ms delay (lets the selection state animate first)

**Animations:**
- Mount: stagger cards in with `delay: i * 0.06`, `y: 12 → 0`, opacity `0 → 1`, duration 240ms, ease-out
- Card hover: 160ms ease-out
- Select → next route: 200ms hold, then exit fade

**Demo path:** user lands here → cards animate in → user clicks "Bricks" card → it gets selected → auto-navigates to `/brand`.

---

## Scene 2 — Brand Kit (`/brand`)

**Goal:** show brand customisation flowing live into the phone preview.

**Layout** (two columns, 60/40 split, 32px gap):

```
┌──────────────────────────────┬──────────────────────┐
│ H1: Set up your brand kit    │                      │
│ Body: Upload once, apply     │   [Phone frame]      │
│ everywhere                   │   ┌──────────────┐   │
│                              │   │              │   │
│ FIELD: Business name         │   │  Mason & Co  │   │
│ [Mason & Co. Bricklayers   ] │   │  brick stack │   │
│                              │   │   playable   │   │
│ FIELD: Logo                  │   │              │   │
│ [Upload zone — drag or       │   │  iframe of   │   │
│  click. Shows preview after  │   │  mason-      │   │
│  upload]                     │   │  bricks.html │   │
│                              │   │              │   │
│ FIELD: Primary colour        │   └──────────────┘   │
│ [#FF6B1A ●] [colour picker]  │                      │
│                              │  Preview updates as  │
│ FIELD: Secondary colour      │  you edit ↑          │
│ [#0D1B3D ●] [colour picker]  │                      │
│                              │                      │
│ [Continue →] (primary)       │                      │
└──────────────────────────────┴──────────────────────┘
```

**Field anatomy:**
- 13px label, weight 500, `ink-700`, 6px above input
- Input height 36px, `radius-md`, 1px `cream-400` border, white bg
- Focus: `border-color: blue-500`, `box-shadow: 0 0 0 3px rgba(47, 107, 255, 0.32)`
- Logo upload zone: dashed `cream-400` border, 120px tall, drag-and-drop icon centred. **For the demo**, clicking it instantly fills with the Mason logo (`/public/assets/mason-logo.svg`) — no real file dialog. This is a presentation, not a real product.
- Colour picker: 32×32 swatch + 14px hex value next to it; clicking either opens an inline 8-colour palette popover

**State writes:**
- Each input update → `dispatch({ type: 'UPDATE_BRAND', field, value })` (debounced 100ms)
- Continue button → `navigate('/builder')`

**Phone preview behaviour (the wow moment):**
- The phone frame on the right is `<PhonePreview />`
- Inside the frame, an iframe loads `/stitch/mason-bricks.html?primary=FF6B1A&secondary=0D1B3D&logo=...&name=...`
- The Stitch HTML reads those URL params and applies them via CSS custom props on its root
- When the user changes the primary colour in the form, the parent re-keys the iframe with the new params → it reloads instantly with the new branding
- For smoothness, debounce the iframe src update by 150ms so dragging a colour picker doesn't thrash it

**Animations:**
- Mount: form slides in from left (`x: -16 → 0`, 320ms), phone slides in from right (`x: 16 → 0`, 320ms, delay 80ms)
- Each form field: stagger fade-in, `delay: i * 0.05`
- Colour change: phone iframe smooth cross-fade (240ms opacity dip during re-key)

**Demo path:** user lands here with empty fields → logo zone clicked → Mason logo populates → primary colour clicked → orange selected → secondary clicked → navy selected → phone rebrands live for each → Continue clicked.

---

## Scene 3 — Builder Workspace (`/builder`)

**Goal:** show the three-pane editor and live copy editing.

**Layout** (three columns: 240px / flex / 320px):

```
┌──────────────┬─────────────────────────┬──────────────────┐
│ ASSETS       │                         │ PROPERTIES       │
│              │      [Phone preview     │                  │
│ [Layers]     │       loaded with       │ Section: Game    │
│ ▸ Main Frame │       Mason brand]      │ Difficulty:      │
│   ✓ Brick    │                         │ [Easy] [Med✓]    │
│   Game       │   The phone is the      │ [Hard]           │
│   Content    │   SAME iframe as        │                  │
│   Header     │   Scene 2, persisting   │ Section: Copy    │
│   Text       │   the brand kit         │                  │
│   CTA Button │                         │ Headline:        │
│              │   Header overlays the   │ [Mason & Co...]  │
│ [Templates]  │   phone bezel show:     │                  │
│ [Assets]     │   "Stack_Burger_Pro"    │ CTA Text:        │
│   tabs       │   "All changes saved"   │ [Get 3 free    ] │
│              │                         │ [quotes        ] │
│              │                         │                  │
│              │                         │ Section: Theme   │
│              │                         │ Color Palette:   │
│              │                         │ [● ● ● ●]        │
│              │                         │                  │
│              │                         │ [Publish ▶]      │
│              │                         │   (primary,      │
│              │                         │    full width)   │
└──────────────┴─────────────────────────┴──────────────────┘
```

The three-pane workspace matches the Stitch mockups the team has already shown (Bondi Grind, Maison Crumb, Stack Burger). Reuse the visual layout exactly.

**Centre canvas:**
- Background `cream-100` with a 16px dotted grid in `cream-300` at 40% opacity
- Phone frame centred, scale 0.85 so it fits the viewport
- Above the phone: a small floating toolbar with 4 icons (move, frame, hand, text) — purely decorative for the demo

**Left panel (Layers):**
- Tab toggle at top: `Layers` (active) | `Templates` | `Assets`
- Tree view of layers, Mason brick game has: Main Frame > Brick Game Content (active, highlighted Cobalt), Header Text, CTA Button
- Lucide icons inline: `Layers`, `Image`, `Type`, `Square`

**Right panel (Properties):**
- Sections divided by `cream-300` hairlines
- **Game Difficulty:** 3 segmented buttons; "Medium" active (Cobalt fill, white text); the others are ghost buttons
- **Copy section** (the one that drives the demo):
  - Headline input prefilled "Mason & Co. Bricklayers"
  - CTA Text textarea (2 lines tall) prefilled empty; user types "Get 3 free quotes"
  - Each keystroke → `dispatch({ type: 'UPDATE_CREATIVE', field: 'ctaText', value })`
  - The phone iframe re-keys with the new CTA via URL param (`?cta=Get+3+free+quotes`)
- **Color Palette:** 4 round swatches showing the Mason orange + navy + 2 neutrals; first is selected (3px Cobalt ring)
- **Publish button** at the bottom: full-width primary, 38px tall (`btn-lg`), Lucide `Send` icon, label "Publish"

**State writes:**
- Difficulty toggle → `UPDATE_CREATIVE`
- CTA edit → `UPDATE_CREATIVE` (debounce 100ms)
- Publish button → opens the `<PublishModal />`, does NOT navigate. The modal is rendered inline on top of the builder route. See Scene 4.

**Animations:**
- Mount: three panels slide in (left from left, right from right, centre fades + scales from 0.96)
- Phone update on CTA change: same 240ms cross-fade as Scene 2

**Demo path:** user lands here (brand kit already applied) → user prompts the Builder Agent (below the phone) or edits copy by hand → phone updates live → user clicks Publish.

### Builder Agent panel (scripted)

A persistent chat drawer occupies the bottom of the centre column, beneath the phone preview (phone scales to `0.7` to make room). It looks like a real AI assistant; under the hood it is keyword-matching + a faked streaming reveal with **zero network calls**. Full spec in `Documentation/AGENT.md`.

- **Header:** Lucide `Sparkles` in a small Cobalt→Teal gradient square (the only gradient allowed in product UI — it telegraphs "AI"), "Builder Agent" label, "Sonnet 4.7" tag right.
- **Messages:** user bubbles right (`blue-50` / `blue-700`), agent bubbles left (`cream-200` / `ink-900`). The streaming agent message shows a blinking Cobalt cursor until complete.
- **Empty state:** one-tap suggestion chips ("Make the CTA feel more urgent", …) that submit on click.
- **Input row:** text field + Cobalt send button (`ArrowUp`). Disabled while streaming.
- **Behaviour:** on submit → `AGENT_SUBMIT` (adds the user message + an empty agent message) → response streams word-by-word (~3.2s, first word at 240ms, punctuation pauses) → on completion `AGENT_STREAM_UPDATE` persists the final text and the script's `mutations` dispatch into `creative`/`brand`, flowing live into the phone. Four scripts (urgency, speed, on-brand, confetti) + a graceful fallback.
- **Reduced motion:** the response renders instantly instead of streaming.

---

## Scene 4 — Publish Modal (`/builder` with modal overlay)

**Goal:** show distribution moat — one-click to 4 networks.

**Layout** (modal centered, 560px wide, on top of dimmed builder):

```
┌────────────────────────────────────────────────────┐
│ Publish to ad networks                       [✕]   │
│ Choose where to deploy this playable               │
├────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────┐   │
│ │ [Meta logo] Meta                    [Toggle] │   │
│ │             Facebook · Instagram             │   │
│ │             Connected · act_1234567890       │   │
│ └──────────────────────────────────────────────┘   │
│ ┌──────────────────────────────────────────────┐   │
│ │ [Google logo] Google Ads            [Toggle] │   │
│ │               Search · Display · YouTube     │   │
│ │               Connected · 234-567-8901       │   │
│ └──────────────────────────────────────────────┘   │
│ ┌──────────────────────────────────────────────┐   │
│ │ [TikTok logo] TikTok for Business   [Toggle] │   │
│ │               In-feed · Spark Ads            │   │
│ │               Not connected                  │   │
│ └──────────────────────────────────────────────┘   │
│ ┌──────────────────────────────────────────────┐   │
│ │ [Unity logo] Unity Ads              [Toggle] │   │
│ │              Mobile gaming inventory         │   │
│ │              Not connected                   │   │
│ └──────────────────────────────────────────────┘   │
├────────────────────────────────────────────────────┤
│ Daily budget: $50                                  │
│ Run until: 14 days from now                        │
├────────────────────────────────────────────────────┤
│              [Cancel] [Publish to 2 networks ▶]    │
└────────────────────────────────────────────────────┘
```

**Modal anatomy:**
- 560px wide, `radius-lg`, `--shadow-xl`, `cream-50` background
- Header: 24px padding, H3 title + 12px subtitle below + close button top-right (32×32 ghost button)
- Backdrop: `rgba(23, 22, 20, 0.4)` with `backdrop-filter: blur(4px)`
- Click backdrop or close button → dismiss (returns to Builder)

**Network row anatomy** (each, ~80px tall):
- Padding 14px, border 1px `cream-300`, `radius-md`, 12px gap to next row
- 40×40 logo square left (Meta blue, Google white-with-G, TikTok black, Unity black — actual brand colours, simplified SVG)
- Centre: name (15px / 500), placement subtitle (12px / `ink-500`), connection status (12px / `ink-500` if connected, `amber-700` if not)
- Right: toggle switch (36×20px, Cobalt when on)
- Default state on mount: Meta ON, Google OFF, TikTok OFF, Unity OFF — user toggles Google ON during the demo

**Footer:**
- Budget + duration on the left (presentational only, not editable for the demo)
- Cancel (ghost) + Publish primary button on the right
- Publish button label dynamically reflects count: "Publish to 1 network", "Publish to 2 networks", etc.

**State writes:**
- Toggle → `dispatch({ type: 'TOGGLE_NETWORK', network: 'google' })`
- Publish → close modal, set `distribution.publishedAt = Date.now()`, `navigate('/analytics')` after a 400ms success animation

**Success animation (between Publish click and navigation):**
- All enabled rows briefly pulse Cobalt (300ms)
- A mint checkmark draws on top of each pulsed row
- 400ms total, then modal exits (scale 1 → 0.96, opacity 1 → 0, 240ms)
- Navigate to `/analytics`

**Animations:**
- Modal enter: backdrop fade + modal scale 0.96 → 1, opacity 0 → 1, 240ms ease-out
- Modal exit: reverse, 240ms ease-in
- Toggle switch: 160ms standard transition
- Row pulse on publish: keyframe `border-color cream-300 → blue-500 → cream-300`

**Demo path:** Publish modal opens → Meta already on → user toggles Google on → button label updates to "Publish to 2 networks" → user clicks Publish → success animation plays → analytics page.

---

## Scene 5 — Analytics Dashboard (`/analytics`)

**Goal:** close the loop. Show "ad-tech-grade analytics" USP in action.

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│ TOAST (top-right, dismissible):                             │
│ [✓] Mason & Co. brick stack is live across 2 networks      │
├─────────────────────────────────────────────────────────────┤
│ H1: Campaign performance                                    │
│ Body: Mason & Co. Bricklayers · Brick Stack · Live          │
│                                                             │
│ Date range pill: [Last 24 hours ▾]                          │
├─────────────────────────────────────────────────────────────┤
│ KPI strip — 4 cards, equal width, 8px gap:                  │
│ ┌──────────┬──────────┬──────────┬──────────┐               │
│ │ IMPRES.  │ COMPLET. │ CTR      │ COST/CLK │               │
│ │ 12,847   │ 78.4%    │ 12.4%    │ $0.42    │               │
│ │ ↑ +3.2%  │ vs 15%   │ vs 0.1%  │ ↓ 18%    │               │
│ │ sparkline│ video    │ banner   │ vs avg   │               │
│ └──────────┴──────────┴──────────┴──────────┘               │
├─────────────────────────────────────────────────────────────┤
│ Main chart (320px tall):                                    │
│ Engagement over time — line chart, Cobalt primary series    │
│ X axis: 24 hours · Y axis: engagement %                     │
├─────────────────────────────────────────────────────────────┤
│ Two-up grid:                                                │
│ ┌─────────────────────┬─────────────────────┐               │
│ │ Distribution by net │ Funnel              │               │
│ │ [bar chart]         │ Saw → Played → Clk  │               │
│ │ Meta: 8,201 imp     │ → Quote requested   │               │
│ │ Google: 4,646 imp   │                     │               │
│ └─────────────────────┴─────────────────────┘               │
└─────────────────────────────────────────────────────────────┘
```

**The animation that sells it:**
- On mount, all KPI numbers start at 0
- Use `useCountUp` hook to animate each to its final value over 1.6 seconds, ease-out
- Stagger by 120ms between KPIs: Impressions starts at 0ms, Completion at 120ms, CTR at 240ms, Cost at 360ms
- Use `Intl.NumberFormat` for thousands separators, `toFixed(1)` for percentages, `toFixed(2)` for dollars
- The line chart draws in over 800ms (`stroke-dasharray` trick)
- The funnel bars grow from left over 1.2s, staggered

**KPI card anatomy:**
- 24px padding, `radius-lg`, `cream-50` bg, `--shadow-sm` + hairline border
- Eyebrow (12px Eyebrow style, `ink-500`): "IMPRESSIONS"
- Big number (32px / 600 / Inter, tabular-nums): "12,847"
- Comparison line (12px / `mint-600` for positive, `danger` for negative): "↑ +3.2% vs video benchmark"
- Tiny sparkline (60×20 SVG, `blue-500` stroke 1.5px) bottom-right

**Toast:**
- Top-right of viewport, 12px above content
- 320px wide, `cream-50` bg, `--shadow-lg`, `radius-md`, 14px padding
- Mint checkmark icon left, message text, dismiss × right
- Auto-dismiss after 4 seconds
- Slide in from top (`y: -16 → 0`, opacity), 240ms ease-out

**Hardcoded final values:**

```js
const METRICS = {
  impressions: 12847,
  completionRate: 78.4,
  ctr: 12.4,
  costPerClick: 0.42,
  metaImpressions: 8201,
  googleImpressions: 4646,
  funnel: { saw: 12847, played: 10076, clicked: 1593, quoted: 287 }
};
```

These are aspirational-but-realistic numbers chosen to make the USP land: 78% completion vs. 15% video benchmark; 12% CTR vs. 0.1% banner benchmark.

**State reads:**
- `brand.name` (for the title: "Mason & Co. Bricklayers")
- `creative.template` (for the breadcrumb)
- `distribution.networks` (to filter the per-network bar chart; if Unity is off, don't show it)
- `distribution.publishedAt` (to display "Live for 2 minutes" — calculate dynamically against `Date.now()`)

**State writes:** none. This is the terminal scene.

**Demo path:** user lands here from publish success → toast slides in → KPIs animate from 0 → chart draws → presenter pauses for 5 seconds while audience absorbs.

---

## Phone preview component (reused in Scenes 2 and 3)

`<PhonePreview brandData={brand} creative={creative} />` renders:

1. iPhone-style frame SVG (380×780 viewBox, scaled to fit container)
2. Inside the screen area, an iframe pointing at:
   ```
   /stitch/mason-bricks.html
     ?primary=FF6B1A
     &secondary=0D1B3D
     &logo=/assets/mason-logo.svg
     &name=Mason%20%26%20Co.%20Bricklayers
     &cta=Get%203%20free%20quotes
   ```
3. The Stitch HTML reads `URLSearchParams` on load and applies via CSS variables on `:root`

To prevent flicker when props change rapidly, debounce the iframe src update by 150ms and use opacity 0.6 → 1 during the swap.

**Fallback:** if iframe fails to load within 2 seconds, swap to `<img src="/assets/thumbs/mason-bricks-fallback.png" />`. Never a white box mid-demo.

---

## Routing (`src/App.jsx`)

```jsx
<DemoProvider>
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/templates" />} />
      <Route element={<AppShell />}>
        <Route path="/templates" element={<TemplateGallery />} />
        <Route path="/brand" element={<BrandKit />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/analytics" element={<Analytics />} />
      </Route>
    </Routes>
  </BrowserRouter>
</DemoProvider>
```

The PublishModal is rendered conditionally inside `<Builder />`, not as a route. This avoids the URL-mid-modal awkwardness.

No `<ProtectedRoute>`. Every route is directly accessible. If the presenter jumps to `/analytics` cold, the page should render fine using the default state in `DemoContext`.

---

## Out-of-band: thumbnails for Scene 1 cards

Generate 240×180 PNG thumbnails of the Stitch HTMLs and place at:
- `/public/assets/thumbs/mason-bricks.png`
- `/public/assets/thumbs/maison-crumb.png`
- `/public/assets/thumbs/stack-burger.png`

Quickest method: open each Stitch HTML in Chrome, devtools mobile 380×740 view, screenshot, crop, resize. Don't burn time generating these programmatically — it's a 5-minute manual task.
