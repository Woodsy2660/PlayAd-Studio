# DESIGN_SYSTEM.md — PlayAd Studio Design Tokens & Components

## Color Palette

All colors are defined as CSS custom properties in `src/index.css` and extended into Tailwind config.

### Brand Colors
```
--color-navy:          #1A2744    /* Primary dark — headers, navbar, dark sections */
--color-navy-light:    #243352    /* Hover/lighter navy variant */
--color-teal:          #2A7B88    /* Secondary accent — borders, icons, focus rings */
--color-teal-light:    #F0F8FA    /* Teal tint for selected card backgrounds */
--color-amber:         #E8A838    /* CTA, active states, highlights */
--color-amber-hover:   #D49A30    /* Amber darkened for hover */
```

### Neutrals
```
--color-bg-page:       #EEF0F4    /* Page background (onboarding screens) */
--color-bg-editor:     #E4E7EC    /* Editor center panel background */
--color-bg-card:       #FFFFFF    /* Card/panel surfaces */
--color-border:        #E0E3E8    /* Default borders */
--color-border-hover:  #C8CCD2    /* Border on hover */
```

### Text
```
--color-text-primary:  #1A2744    /* Headings, emphasis (same as navy) */
--color-text-body:     #3A3F47    /* Body text */
--color-text-muted:    #6B7280    /* Helper text, placeholders, secondary */
--color-text-faint:    #9CA3AF    /* Disabled, footnotes */
```

### Semantic
```
--color-success:       #3DAA5C    /* Positive indicators */
--color-danger:        #E84C3D    /* Errors, destructive actions */
--color-info:          #3B82C8    /* Info badges, links */
```

### Chat Bubbles
```
--color-bubble-agent:  #F3F4F6    /* Agent message background */
--color-bubble-user:   #E8A838    /* User message background (amber) */
```

## CSS Variables Setup

In `src/index.css`:
```css
@import "tailwindcss";

@theme {
  --color-navy: #1A2744;
  --color-navy-light: #243352;
  --color-teal: #2A7B88;
  --color-teal-light: #F0F8FA;
  --color-amber: #E8A838;
  --color-amber-hover: #D49A30;
  --color-page: #EEF0F4;
  --color-editor-bg: #E4E7EC;
  --color-card: #FFFFFF;
  --color-border: #E0E3E8;
  --color-border-hover: #C8CCD2;
  --color-text-primary: #1A2744;
  --color-text-body: #3A3F47;
  --color-text-muted: #6B7280;
  --color-text-faint: #9CA3AF;
  --color-success: #3DAA5C;
  --color-danger: #E84C3D;
  --color-bubble-agent: #F3F4F6;
  --color-bubble-user: #E8A838;
  --font-display: 'DM Sans', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

body {
  font-family: 'DM Sans', sans-serif;
  color: #3A3F47;
  background: #EEF0F4;
  margin: 0;
}

* {
  box-sizing: border-box;
}
```

## Typography

| Element | Font | Weight | Size | Color |
|---------|------|--------|------|-------|
| Page title (landing) | DM Sans | 700 | 48px | white / navy |
| Section heading (H1) | DM Sans | 700 | 28px | navy |
| Card heading (H2) | DM Sans | 700 | 24px | navy |
| Sub-heading (H3) | DM Sans | 500 | 18px | navy |
| Body text | DM Sans | 400 | 16px | #3A3F47 |
| Helper / caption | DM Sans | 400 | 14px | #6B7280 |
| Small label | DM Sans | 500 | 12px | #6B7280 |
| Button text | DM Sans | 700 | 16px | navy (on amber bg) |
| Pill chip text | DM Sans | 500 | 14px | varies |
| Chat message | DM Sans | 400 | 14px | navy |
| Data / metrics | JetBrains Mono | 400 | 14px | navy |

## Spacing Scale

Use Tailwind defaults. Key reference values:
```
4px   = p-1, m-1, gap-1
8px   = p-2, m-2, gap-2
12px  = p-3, m-3, gap-3
16px  = p-4, m-4, gap-4
24px  = p-6, m-6, gap-6
32px  = p-8, m-8, gap-8
40px  = p-10, m-10, gap-10
48px  = p-12, m-12, gap-12
```

## Border Radius

```
Buttons, inputs:      8px   → rounded-lg
Cards, panels:        12px  → rounded-xl
Pills, tags:          20px  → rounded-2xl (or rounded-full for circles)
Phone mockup:         32px  → rounded-3xl
```

## Shadows

```
Card shadow:          shadow-sm (0 1px 2px rgba(0,0,0,0.05))
Card hover:           shadow-md (0 4px 6px rgba(0,0,0,0.07))
Navbar:               shadow-lg (0 10px 15px rgba(0,0,0,0.1))
```

---

## Component Patterns

### Buttons

**Primary CTA (Amber)**
```
bg-amber  text-navy  font-bold  py-3  px-8  rounded-lg
hover:bg-amber-hover  transition-all  duration-150
active:scale-[0.98]
```
Height: 48px standard, 52px for final onboarding step ("Launch Editor")

**Secondary / Ghost**
```
bg-transparent  text-text-muted  font-medium  py-2  px-4
hover:text-text-body  transition-colors
```

**Icon Button (send, close)**
```
bg-teal  text-white  w-10  h-10  rounded-lg  flex items-center justify-center
hover:bg-teal/90  transition-colors
```

### Inputs

**Text Input**
```
w-full  h-11  px-4  rounded-lg  border  border-border  bg-white
text-text-body  text-base  placeholder:text-text-faint
focus:outline-none  focus:border-teal  focus:ring-1  focus:ring-teal/30
transition-colors
```

**Dropdown / Select**
Same styling as text input, with `appearance-none` and a custom chevron icon on the right.

### Cards

**Standard Card**
```
bg-card  rounded-xl  border  border-border  p-6  shadow-sm
```

**Selectable Card (game types)**
```
Default:   bg-card  rounded-xl  border  border-border  p-4  cursor-pointer
           hover:border-border-hover  hover:shadow-md  transition-all
Selected:  border-teal  border-2  bg-teal-light  scale-[1.02]
```

### Pills / Chips

**Single-select pill (campaign goals)**
```
Default:   border  border-border  rounded-2xl  px-4  py-2
           text-sm  font-medium  text-text-body  bg-white  cursor-pointer
Selected:  bg-amber  text-navy  border-amber  font-bold
```

**Multi-select checkbox row**
```
Checkbox:  w-5  h-5  rounded  border-border  accent-teal
Label:     text-base  text-text-body  ml-3
```

### Toggle Switch

```
Track:     w-11  h-6  rounded-full  bg-border  transition-colors
Track on:  bg-teal
Thumb:     w-5  h-5  rounded-full  bg-white  shadow-sm
           translate-x-0 (off) → translate-x-5 (on)  transition-transform
```

### Chat Bubbles

**Agent message (left-aligned)**
```
bg-bubble-agent  rounded-xl  rounded-tl-sm  px-4  py-3
text-sm  text-navy  max-w-[85%]  self-start
```

**User message (right-aligned)**
```
bg-bubble-user  rounded-xl  rounded-tr-sm  px-4  py-3
text-sm  text-navy  max-w-[85%]  self-end
```

### Progress Bar (Onboarding)

3 steps displayed horizontally with connecting lines.

```
Step circle:
  Default:   w-8  h-8  rounded-full  bg-border  text-text-faint  text-sm  font-bold
  Active:    bg-amber  text-navy
  Completed: bg-teal  text-white  (with checkmark icon)

Step label:
  Default:   text-xs  text-text-faint  mt-1
  Active:    text-xs  text-navy  font-bold  mt-1

Connecting line:
  Default:   h-0.5  flex-1  bg-border
  Completed: bg-teal
```

### Phone Mockup (Preview Panel)

```
Outer frame:  w-[300px]  h-[560px]  bg-navy  rounded-[32px]  p-3
              border-4  border-navy-light  shadow-xl
Notch:        w-24  h-5  bg-navy  rounded-full  mx-auto  -mt-1  relative z-10
Inner screen: w-full  h-full  bg-white  rounded-[24px]  overflow-hidden
```

Inside the screen area, render the selected game template preview using the user's brand colors.

### Navbar (Editor)

```
h-14  bg-navy  flex  items-center  justify-between  px-6  shadow-lg
Logo:    "PlayAd" text-amber font-bold text-xl + "Studio" text-white font-bold text-xl
Center:  text-white  text-sm  font-medium  (project name)
Right:   Amber CTA button "Export" (smaller variant, py-2 px-5)
```

### File Upload Zone

```
border-2  border-dashed  border-teal  rounded-xl  h-28
flex  flex-col  items-center  justify-center  gap-2
bg-teal-light/50  cursor-pointer
hover:bg-teal-light  transition-colors

Icon:  Upload icon (lucide), teal, 24px
Text:  "Upload your logo" text-sm text-teal font-medium
Sub:   "PNG, JPG, or SVG" text-xs text-text-faint
```

Drag active state: `border-amber  bg-amber/5`

---

## Animation Patterns

### Page Transitions (Framer Motion)

Wrap route content in `<AnimatePresence mode="wait">` with:
```jsx
<motion.div
  initial={{ opacity: 0, x: 20 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -20 }}
  transition={{ duration: 0.25, ease: "easeInOut" }}
>
```

### Onboarding Carousel

Slides transition with horizontal movement:
```jsx
// Direction-aware: slides moving forward go left, backward go right
initial={{ opacity: 0, x: direction * 100 }}
animate={{ opacity: 1, x: 0 }}
exit={{ opacity: 0, x: direction * -100 }}
transition={{ duration: 0.3 }}
```

### Micro-interactions (CSS only)

- Button hover: `transition-all duration-150` with scale/color change
- Card hover: `transition-all duration-200` with shadow increase
- Input focus: `transition-colors duration-150` with border color change
- Toggle: `transition-transform duration-200` on thumb position

### Landing Page Background

Subtle animated gradient using CSS keyframes:
```css
@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.landing-bg {
  background: linear-gradient(135deg, #1A2744 0%, #243352 30%, #1A2744 60%, #2A3B55 100%);
  background-size: 300% 300%;
  animation: gradient-shift 12s ease infinite;
}
```
