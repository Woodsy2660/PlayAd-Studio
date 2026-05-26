# DESIGN_SYSTEM.md — PlayAd Studios

The definitive design rulebook for the demo. Mirrors the master `Design.md` brand spec but trims to what this demo actually uses. Every token here is mapped to a Tailwind utility in `tailwind.config.js`.

---

## Brand foundations

**Mission.** PlayAd Studios lets any small business build, ship, and measure a playable ad in an afternoon — no game engine, no agency.

**Positioning.** Canva-easy authoring + ad-tech-grade analytics. We sell time-to-playable and time-to-insight.

**Personality.** Confident, playful-but-precise, builder-friendly.

**Visual principles** (override individual taste calls):

1. **One accent, many supports.** A screen has exactly one primary action. Cobalt Blue is it. Teal, Mint, and Amber illustrate, categorise, and chart — they never compete for clicks.
2. **Warm over white.** The brand canvas is cream, not white. Pure white is reserved for input fields and modal interiors.
3. **Density with air.** Tight tracking on display type, generous section padding around content.
4. **The cube is the only mark we draw.** Hero illustrations reference the logo language. No new mascots.
5. **Motion is feedback, not flourish.** Animations under 480 ms; they confirm an action — they never perform.

---

## Colour tokens

### Cream ladder (the brand canvas)

| Token | Hex | Use |
|-------|-----|-----|
| `cream-50` | `#FDFBF6` | Modal interiors, card surfaces |
| `cream-100` | `#FAF7F0` | **Page canvas — the default background** |
| `cream-200` | `#F4EFE3` | Nested sections, sidebar, KPI card backgrounds |
| `cream-300` | `#EBE4D2` | Hairline borders, dividers |
| `cream-400` | `#D8CFB8` | Heavy borders, disabled chips |

### Ink ladder (warm-dark text, never pure black)

| Token | Hex | Use |
|-------|-----|-----|
| `ink-900` | `#171614` | Primary text on cream (16.8:1 contrast — AAA) |
| `ink-700` | `#3A3833` | Secondary text |
| `ink-500` | `#6B665C` | Tertiary text, captions, icon defaults |
| `ink-400` | `#8E8878` | Placeholders, disabled |
| `ink-300` | `#B5AE9D` | Heavy hairlines |

### Brand accent — Cobalt (the only colour that gets clicked)

| Token | Hex | Use |
|-------|-----|-----|
| `blue-50` | `#EEF3FF` | Subtle accent backgrounds (active nav, selected chips) |
| `blue-100` | `#D7E2FF` | Hover states for accent surfaces |
| `blue-500` | `#2F6BFF` | **Primary accent — every CTA, focus ring, selected state** |
| `blue-600` | `#2455D6` | Hover |
| `blue-700` | `#1B3FA8` | Pressed |

### Supporting brand hues (restricted)

| Token | Hex | Where allowed |
|-------|-----|---------------|
| `teal-500` | `#1FB8C7` | Data viz series 2, illustrations |
| `mint-500` | `#34C28A` | Success states, "live" indicators, positive deltas |
| `amber-500` | `#F4B740` | Warnings, chart highlights, "moment of note" annotations |
| `danger` | `#E5484D` | Destructive actions and errors only |

**Iron rule:** never use all four brand hues with equal weight on the same screen. The logo is the only place they coexist.

### Data-viz palette (use in this order, never by hue preference)

1. `#2F6BFF` Cobalt (series 1, always)
2. `#1FB8C7` Teal
3. `#F4B740` Amber
4. `#34C28A` Mint
5. `#6B665C` Ink-500 (neutral baseline / "Other")

---

## Typography

### Font stack

| Role | Family | Where |
|------|--------|-------|
| UI + body | **Inter Variable v4.1** | Everywhere |
| Display ≥24px | **Inter Display** (auto via `font-optical-sizing: auto`) | Headlines |
| Monospace | **JetBrains Mono** | Numbers in tables, KPIs, ad-account IDs |
| Fallback | `ui-sans-serif, system-ui, -apple-system, sans-serif` | Always |

Load from Google Fonts in `index.html` with `font-display: swap`.

### Type scale (1.25 ratio, 16px base)

| Role | Size | Line-height | Weight | Tracking | Family |
|------|------|-------------|--------|----------|--------|
| Display LG | 60px | 1.05 | 600 | −0.03em | Display |
| H1 | 44px | 1.1 | 600 | −0.025em | Display |
| H2 | 32px | 1.15 | 600 | −0.02em | Display |
| H3 | 24px | 1.25 | 600 | −0.015em | Inter |
| H4 | 20px | 1.3 | 600 | −0.01em | Inter |
| Body LG | 18px | 1.55 | 400 | −0.005em | Inter |
| Body | 16px | 1.55 | 400 | 0 | Inter |
| Body SM | 14px | 1.5 | 400 | 0 | Inter |
| UI Label | 13px | 1.4 | 500 | 0.005em | Inter |
| Caption | 12px | 1.4 | 500 | 0.02em | Inter |
| Mono | 14px | 1.5 | 450 | 0 | JetBrains Mono |
| Eyebrow | 12px | 1.2 | 600 | 0.08em UPPERCASE | Inter |

The negative letter-spacing on display sizes is non-negotiable — it's what makes the brand look premium.

### Mode rules

- **Marketing pages:** Display LG allowed.
- **Product UI (this demo):** never larger than H2 (32px). Density beats spectacle.
- **Numbers** (KPI values, prices, IDs): always JetBrains Mono with `font-variant-numeric: tabular-nums`.

---

## Spacing (4px base)

| Token | Value | Common use |
|-------|-------|-----------|
| `space-1` | 4px | Icon-to-text gap |
| `space-2` | 8px | Element-to-element default |
| `space-3` | 12px | Component-internal padding |
| `space-4` | 16px | Component-internal padding |
| `space-6` | 24px | Card padding, gap between cards |
| `space-8` | 32px | Section internal padding |
| `space-12` | 48px | Section vertical padding (product) |
| `space-16` | 64px | Section vertical padding (marketing) |
| `space-24` | 96px | Hero vertical padding |

---

## Border radius

| Token | Value | Use |
|-------|-------|-----|
| `radius-xs` | 2px | Tags, badges |
| `radius-sm` | 4px | Small buttons |
| `radius-md` | 6px | **Default — buttons, inputs, cards** |
| `radius-lg` | 10px | Large cards, modals |
| `radius-xl` | 16px | Hero containers |
| `radius-pill` | 999px | Status chips, avatars |

Default for everything that looks like a control: **6px**. Never go above 10px on controls.

---

## Elevation (layered warm shadows)

```css
--shadow-xs: 0 1px 1px rgba(23, 22, 20, 0.04);
--shadow-sm:
  0 1px 2px rgba(23, 22, 20, 0.06),
  0 1px 1px rgba(23, 22, 20, 0.04);
--shadow-md:
  0 4px 8px rgba(23, 22, 20, 0.05),
  0 2px 3px rgba(23, 22, 20, 0.04),
  0 1px 1px rgba(23, 22, 20, 0.04);
--shadow-lg:
  0 12px 24px rgba(23, 22, 20, 0.06),
  0 4px 8px rgba(23, 22, 20, 0.04),
  0 1px 2px rgba(23, 22, 20, 0.04);
--shadow-xl:
  0 24px 48px rgba(23, 22, 20, 0.08),
  0 8px 16px rgba(23, 22, 20, 0.05);
--shadow-focus: 0 0 0 3px rgba(47, 107, 255, 0.32);
```

| Surface | Use |
|---------|-----|
| Card on cream | `shadow-sm` + 1px hairline border |
| Card on white modal | Hairline border only, no shadow |
| Dropdown / popover | `shadow-lg` |
| Modal | `shadow-xl` + dimmed backdrop |
| Input focus | `shadow-focus` |
| Toast | `shadow-md` |

---

## Components

### Buttons

```
Size sm:   28px height, 10px padding-x, 13px font
Size md:   36px height, 14px padding-x, 14px font  ← default
Size lg:   38–44px height, 18px padding-x, 14–15px font
```

| Variant | Background | Text | Border | Hover |
|---------|------------|------|--------|-------|
| Primary | `blue-500` | white | none | `blue-600` |
| Secondary | `cream-50` | `ink-900` | `cream-400` | `cream-200` bg |
| Ghost | transparent | `ink-700` | none | `cream-200` bg |
| Destructive | `danger` | white | none | darker red |
| Inverse | `ink-900` | `cream-50` | none | `ink-700` |

All buttons: `radius-md`, `font-weight 500`, `transition: all 160ms cubic-bezier(0.2, 0, 0, 1)`, `:active { transform: scale(0.98) }`.

### Inputs

- 36px height, 10/12 padding, `radius-md`, white background, 1px `cream-400` border
- Focus: `border-color: blue-500`, `box-shadow: shadow-focus`
- Error: `border-color: danger`, focus ring in `danger` at 24% opacity
- Label: 13px / weight 500 / `ink-700`, 6px above input
- Helper text: 12px / `ink-500`, 4px below

### Cards

- Background `cream-50`, `radius-lg`, padding `space-6` (24px), `shadow-sm` + inset hairline
- Interactive cards: `shadow-md` + `translateY(-1px)` on hover, 160ms

### Sidebar

- 240px wide, `cream-200` background, 1px `cream-300` right border
- 32px nav items, 8px icon-text gap
- Section labels in Eyebrow style
- Active item: 2px `blue-500` left rail + `blue-50` background + `blue-600` text

### Top bar (marketing) / App top bar (product)

- 56px tall (product) or 72px tall (marketing)
- `cream-100` background, 1px `cream-300` bottom border (appears on scroll for marketing)
- Logo left, breadcrumb or nav centre, save status + avatar right

### Modal

- Max-width 560px (forms) or 720px (content), `radius-lg`, `shadow-xl`
- Backdrop: `rgba(23, 22, 20, 0.4)` with `backdrop-filter: blur(4px)`
- Padding 32px (or 24px for tighter modals)
- Title H3 + body 14–16px + footer action row right-aligned

### Toast

- 320px wide, `cream-50` bg, `shadow-md`, `radius-md`, 14px padding
- Top-right of viewport, 24px from edges
- Mint check icon + message + dismiss × button
- Auto-dismiss 4s, slide in from top (`y: -16 → 0`)

### Badges / tags

- 20px height, 0/8 padding, `radius-pill`, 12px / weight 500
- Each brand hue has paired bg/text:
  - Mint: bg `#E8F8F1`, text `#1A7D52`
  - Amber: bg `#FEF5E0`, text `#8B6210`
  - Cobalt: bg `blue-50`, text `blue-600`
  - Danger: bg `#FDECEC`, text `danger`

Never use saturated brand colour as badge fill.

---

## Iconography

**Lucide React** (`lucide-react`), stroke-width 1.75, sizes 14/16/20/24.

- Inline with text: 16px
- Sidebar nav: 18px
- Hero / marketing: 24px
- Default colour: `currentColor` (inherits from text)
- Decorative: `ink-500`

Don't mix icon libraries. Lucide for everything.

---

## Motion

```css
--duration-instant: 80ms;
--duration-fast: 160ms;    /* hover, focus, button press */
--duration-base: 240ms;    /* dropdowns, default transitions */
--duration-slow: 320ms;    /* modals, route transitions */
--duration-deliberate: 480ms;  /* hard ceiling for product UI */

--ease-out: cubic-bezier(0.2, 0, 0, 1);    /* entering UI */
--ease-in: cubic-bezier(0.4, 0, 1, 1);     /* exits */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring: cubic-bezier(0.5, 1.6, 0.4, 1);
```

**Rules:**
- Enter with ease-out, exit with ease-in. Never use linear except for indeterminate progress.
- Hover transitions: 160ms.
- Press: `transform: scale(0.98)`, instant.
- Focus rings appear instantly, no fade.
- Honour `prefers-reduced-motion: reduce` — collapse all transitions to 0ms.

---

## Tailwind utility mapping

The `tailwind.config.js` in this repo extends Tailwind's defaults so the tokens above are available as utilities:

```html
<div class="bg-cream-100 text-ink-900 font-sans">
  <h1 class="font-display text-h1 tracking-tight">Set up your brand kit</h1>
  <p class="text-ink-500 text-body">Upload once, apply everywhere</p>
  <button class="bg-blue-500 text-white px-4 h-9 rounded-md hover:bg-blue-600
                 transition-all duration-fast ease-out">
    Continue
  </button>
</div>
```

Custom shadow utilities: `shadow-warm-sm`, `shadow-warm-md`, `shadow-warm-lg`, `shadow-warm-xl`, `shadow-focus`.
Custom duration utilities: `duration-fast`, `duration-base`, `duration-slow`.

---

## Do's and don'ts

**Do**
- Lead every screen with one primary Cobalt action.
- Use `cream-100` as the default page background.
- Use `ink-900` for text on cream — never pure black.
- Use tabular numerics whenever numbers appear next to other numbers.
- Honour `prefers-reduced-motion`.

**Don't**
- Use all four brand colours at equal weight on the same screen.
- Use pure white as a page background — only for inputs and modal interiors.
- Show more than one primary button at the same time.
- Introduce a second sans-serif. Inter is the only family.
- Use multi-colour gradients across whole sections.
- Use border-radius > 10px on controls.
- Animate longer than 480ms in the product.
- Use ease-in for entering elements — feels laggy.
- Invent new illustration systems. The cube is the language.

---

## Accessibility ship-gate

Before declaring the demo done, walk this checklist:

- [ ] All body text ≥ 4.5:1 contrast on its background
- [ ] All interactive UI components ≥ 3:1 against adjacent surfaces
- [ ] Focus state visible on every interactive element (`shadow-focus`)
- [ ] No information conveyed by colour alone — pair with icon, label, or pattern
- [ ] Min tap target 44 × 44 px on touch viewports
- [ ] `prefers-reduced-motion` honoured
- [ ] Form inputs have programmatic labels
- [ ] Modal traps focus and returns it to the trigger on close
- [ ] Charts have a text alternative
- [ ] All images have meaningful `alt` (or `alt=""` if decorative)
- [ ] Keyboard-only walkthrough completes every primary flow
