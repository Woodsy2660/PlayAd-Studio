# SCREENS.md — Screen-by-Screen Implementation Specs

## Route Map

| Route | Screen | Component | File |
|-------|--------|-----------|------|
| `/` | Landing | Landing | screens/Landing.jsx |
| `/onboarding/welcome` | Welcome Carousel | Welcome | screens/Welcome.jsx |
| `/onboarding/business` | Business Info | BusinessInfo | screens/BusinessInfo.jsx |
| `/onboarding/marketing` | Marketing Info | MarketingInfo | screens/MarketingInfo.jsx |
| `/onboarding/operations` | Operations | Operations | screens/Operations.jsx |
| `/editor` | Main Editor | Editor | screens/Editor.jsx |

---

## Screen 1: Landing (`/`)

**File:** `src/screens/Landing.jsx`

**Purpose:** First impression. Communicate the product in 5 seconds, get the user to click "Get Started."

**Layout:** Full viewport height and width. Dark background. All content vertically and horizontally centered.

**Background:** Animated gradient using the `landing-bg` CSS class defined in DESIGN_SYSTEM.md. Subtle slow-moving gradient between navy shades.

**Content (centered column, max-w-lg, text-center):**

1. **Brand name** — Two `<span>` elements side by side:
   - "PlayAd" in amber (#E8A838), DM Sans bold, 48px
   - " Studio" in white, DM Sans bold, 48px
2. **Tagline** — "Self-serve playable ads for every brand" in white, 20px, font-normal, mt-4
3. **CTA Button** — "Get Started" amber button, mt-10, large size (h-12, px-10, text-lg)
   - `onClick`: navigate to `/onboarding/welcome`
4. **Helper text** — "No coding required. Build your first ad in minutes." in #9CA3AF, text-sm, mt-6

**Interactions:**
- CTA button: `hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] transition-all`
- Page enter: Framer Motion fade-in from below (y: 20 → 0, opacity: 0 → 1, duration 0.5s)

**No data written to context on this screen.**

---

## Screen 2: Welcome Carousel (`/onboarding/welcome`)

**File:** `src/screens/Welcome.jsx`

**Purpose:** Quick 3-slide product tour. Build excitement before forms.

**Layout:** Light gray bg (#EEF0F4), full viewport. Centered white card (max-w-2xl, rounded-xl, p-10, shadow-sm). "Skip" link positioned top-right inside the card.

**State:** `const [currentSlide, setCurrentSlide] = useState(0)`

**Slide Data:**
```js
const slides = [
  {
    icon: "MousePointerClick",  // lucide icon name
    heading: "Drag. Drop. Play.",
    body: "Choose from game templates — catch, quiz, spin-to-win — and customise with your brand in minutes."
  },
  {
    icon: "Globe",
    heading: "One click, every channel",
    body: "Push your playable ad to partner apps, websites, and social networks with built-in targeting."
  },
  {
    icon: "BarChart3",
    heading: "Real-time analytics",
    body: "See completion rates, play time, CTR, and conversions — metrics static ads can't offer."
  }
]
```

**Slide Content (centered within card):**
- Icon: Lucide icon, 64x64px, teal color, centered, mb-6
- Heading: navy, 28px, font-bold, text-center, mb-3
- Body: #6B7280, 16px, text-center, max-w-md, mx-auto, leading-relaxed

**Dot Indicators:** 3 circles below the body text, centered, mt-8, gap-2
- Active: w-2.5 h-2.5 rounded-full bg-amber
- Inactive: w-2.5 h-2.5 rounded-full bg-gray-300

**Bottom Bar (inside card, flex justify-between, mt-8):**
- Left: empty (or "Back" if not on first slide)
- Right: "Next" amber button. On slide 3, text changes to "Let's Build →"

**Skip Link:** Absolute positioned top-right of card. "Skip" text in text-text-muted, text-sm. Navigates to `/onboarding/business`.

**Slide Transitions:** Framer Motion AnimatePresence with horizontal slide. Direction tracked: forward slides move content left, backward moves right.

**Navigation:**
- "Next" on slides 0-1: increment currentSlide
- "Next" on slide 2 ("Let's Build"): navigate to `/onboarding/business`
- "Skip": navigate to `/onboarding/business`

**No data written to context on this screen.**

---

## Screen 3: Business Info (`/onboarding/business`)

**File:** `src/screens/BusinessInfo.jsx`

**Uses:** `OnboardingShell` wrapper component.

### OnboardingShell Component

**File:** `src/components/layout/OnboardingShell.jsx`

Shared wrapper for screens 3-5. Props: `currentStep` (1, 2, or 3), `title` (card heading), `onBack` (function or null), `onNext` (function), `nextLabel` (string, default "Next"), `nextDisabled` (boolean).

**Layout:**
- Light gray bg, full viewport, flex column, items-center, pt-10
- ProgressBar component at top
- White card below (max-w-xl, rounded-xl, p-8, shadow-sm, mt-8)
- Card heading: `title` prop, navy, 24px, font-bold, mb-6
- Card children: `{children}` (the form fields)
- Bottom bar below card content: flex justify-between, mt-8
  - Left: "Back" ghost button (hidden if onBack is null)
  - Right: amber button with `nextLabel` text

### ProgressBar Component

**File:** `src/components/onboarding/ProgressBar.jsx`

Props: `currentStep` (1, 2, or 3)

Three steps with labels: "Business Info", "Marketing Info", "Operations"

Layout: flex items-center justify-center gap-0. Each step is a circle + label column, connected by horizontal lines.

For each step (1-3):
- Circle: numbered (1, 2, 3). Completed steps show a Check icon (lucide) instead of the number.
  - Completed: bg-teal text-white
  - Active: bg-amber text-navy
  - Upcoming: bg-gray-200 text-gray-400
- Label below circle: step name
  - Active: text-navy font-bold text-xs
  - Other: text-text-faint text-xs
- Connecting line between circles:
  - Completed: bg-teal h-0.5
  - Other: bg-gray-200 h-0.5

### Business Info Form Fields

**Local state:** form fields initialized from ProjectContext (so Back navigation preserves data).

```js
const [form, setForm] = useState({
  businessName: context.businessName || "",
  industry: context.industry || "",
  primaryColor: context.primaryColor || "#E8A838",
  secondaryColor: context.secondaryColor || "#2A7B88",
  tagline: context.tagline || "",
  logoFile: context.logoFile || null,
})
```

**Fields (rendered inside OnboardingShell children):**

1. **Business Name** — `<label>` + text input. Required.
2. **Industry** — `<label>` + `<select>` dropdown.
   Options: "Select your industry" (disabled default), "Retail", "Food & Beverage", "Fitness", "Education", "Tech", "Finance", "Services", "Other"
3. **Brand Colors** — `<label>` "Brand Colors" then a flex row with:
   - Two color input circles: `<input type="color">` styled as 40x40px circles (rounded-full, border, cursor-pointer)
   - Each has a text input beside it showing the hex value (w-24, font-mono, text-sm)
   - Labels: "Primary" and "Secondary" in text-xs text-text-muted above each pair
4. **Tagline** — `<label>` + text input. Optional.
   Helper text below: "Used in your ad copy" in text-xs text-text-muted mt-1
5. **Logo Upload** — `<label>` + FileUpload component.

**FileUpload Component:**
**File:** `src/components/onboarding/FileUpload.jsx`

A drop zone `<div>` with dashed teal border. Shows Upload icon + "Upload your logo" + accepted formats text. Handles click (hidden file input) and drag-and-drop. On file select, reads to base64 via FileReader and calls `onChange(base64String)`. If a file is already loaded, shows the filename with a small "Remove" button.

**"Next" handler:** Validate that businessName and industry are filled. Dispatch `SET_BUSINESS_INFO` action with form data to ProjectContext. Navigate to `/onboarding/marketing`.

**"Back" handler:** Navigate to `/onboarding/welcome`.

---

## Screen 4: Marketing Info (`/onboarding/marketing`)

**File:** `src/screens/MarketingInfo.jsx`

**Uses:** OnboardingShell with `currentStep={2}`, title "Define your campaign"

**Local state:**
```js
const [form, setForm] = useState({
  campaignGoal: context.campaignGoal || "",
  targetAudience: context.targetAudience || "",
  monthlyBudget: context.monthlyBudget || "",
  currentChannels: context.currentChannels || [],
})
```

**Fields:**

1. **Campaign Goal** — `<label>` + PillSelector component (single-select mode).

**PillSelector Component:**
**File:** `src/components/onboarding/PillSelector.jsx`
Props: `options` (string[]), `selected` (string or string[]), `onChange`, `multiple` (boolean, default false)

Renders a flex-wrap row of pill buttons. Click toggles selection.
- Default: white bg, gray border, text-text-body
- Selected: bg-amber, text-navy, border-amber, font-bold
If `multiple` is false, selecting one deselects the previous.

Options for campaign goal: ["Brand Awareness", "Drive Sales", "App Installs", "Lead Generation", "Engagement"]

2. **Target Audience** — text input. Placeholder: "e.g. 18-35 year olds interested in fitness"
3. **Monthly Ad Budget** — `<select>` dropdown. Options: "Select budget range" (disabled), "$0 – $1,000", "$1,000 – $5,000", "$5,000 – $20,000", "$20,000 – $50,000", "$50,000+"
4. **Current Ad Channels** — Checkbox group. Each option is a flex row: styled checkbox + label text.
   Options: "Google Ads", "Meta (Facebook / Instagram)", "TikTok", "LinkedIn", "None / Just starting out"
   Checkbox accent color: teal.

**"Next" handler:** Validate campaignGoal is selected. Dispatch `SET_MARKETING_INFO`. Navigate to `/onboarding/operations`.

**"Back" handler:** Navigate to `/onboarding/business`.

---

## Screen 5: Operations (`/onboarding/operations`)

**File:** `src/screens/Operations.jsx`

**Uses:** OnboardingShell with `currentStep={3}`, title "Set your ad preferences", nextLabel "Launch Editor"

**Local state:**
```js
const [form, setForm] = useState({
  gameType: context.gameType || "",
  rewardType: context.rewardType || "",
  deployChannels: context.deployChannels || [],
})
```

**Fields:**

1. **Preferred Game Type** — CardSelector component (single-select grid).

**CardSelector Component:**
**File:** `src/components/onboarding/CardSelector.jsx`
Props: `options` (array of { id, icon, label, description }), `selected` (string), `onChange`

Renders a 2-column grid (on desktop). Each card is clickable.
- Default: white bg, border-border, rounded-xl, p-4, hover:shadow-md
- Selected: border-teal border-2, bg-teal-light, scale-[1.02]

Card content: teal lucide icon (32px) at top, bold navy label below, muted one-line description.

Options:
```js
[
  { id: "catch", icon: "Hand", label: "Catch", description: "Players catch falling items" },
  { id: "quiz", icon: "HelpCircle", label: "Quiz", description: "Answer brand trivia questions" },
  { id: "spin", icon: "RotateCw", label: "Spin to Win", description: "Spin a prize wheel" },
  { id: "match", icon: "Copy", label: "Match", description: "Match pairs to reveal rewards" },
  { id: "runner", icon: "Zap", label: "Runner", description: "Dodge obstacles, collect items" },
]
```

2. **Ad Reward Type** — PillSelector (single-select). Options: ["Discount Code", "Free Trial", "Entry to Win", "None"]

3. **Deployment Channels** — Checkbox group. Options: ["Mobile Apps", "Websites", "Social Media Ads", "Email Campaigns"]

**"Launch Editor" handler:** Validate gameType is selected. Dispatch `SET_OPERATIONS_INFO`. Navigate to `/editor`.

**"Back" handler:** Navigate to `/onboarding/marketing`.

---

## Screen 6: Main Editor (`/editor`)

**File:** `src/screens/Editor.jsx`

**Protected:** Wrap in ProtectedRoute that checks `context.businessName` exists. If not, redirect to `/onboarding/business`.

**Layout:** Full viewport, flex column, overflow hidden (no page scroll).
- Row 1: Navbar (h-14, fixed height)
- Row 2: 3-column flex layout filling remaining height (flex-1, overflow hidden)

```jsx
<div className="h-screen flex flex-col overflow-hidden">
  <Navbar />
  <div className="flex flex-1 overflow-hidden">
    <TemplatePanel />
    <PreviewPanel />
    <AgentPanel />
  </div>
</div>
```

### Navbar Component
**File:** `src/components/editor/Navbar.jsx`

- bg-navy, h-14, flex items-center justify-between, px-6
- Left: logo ("PlayAd" amber + "Studio" white), text-xl font-bold, gap-1
- Center: project name from context (context.businessName + " Ad Campaign"), white, text-sm
- Right: "Export" amber button (py-2 px-5 text-sm rounded-lg). For prototype this button can show an alert: "Export coming soon!"

### TemplatePanel Component
**File:** `src/components/editor/TemplatePanel.jsx`

- w-72 (288px), bg-page, border-r border-border, flex flex-col, overflow-y-auto, p-4

**Section 1 — Templates:**
- Heading: "Templates" text-sm font-bold text-navy uppercase tracking-wider mb-3
- Search input: full width, h-9, text-sm, rounded-lg, border, placeholder "Search templates..."
- Template grid below (grid grid-cols-2 gap-3 mt-4):
  - Each card: bg-white, rounded-lg, border, p-3, cursor-pointer, text-center
  - Card content: teal lucide icon (28px, centered), label below (text-xs font-medium text-navy mt-2)
  - Selected: border-teal border-2, bg-teal-light
  - Templates: same 5 game types from Operations screen. Pre-select the one chosen during onboarding.
  - onClick: update local `selectedTemplate` state → updates PreviewPanel

**Section 2 — Customise (always visible below templates):**
- Divider: border-t border-border mt-4 pt-4
- Heading: "Customise" text-sm font-bold text-navy uppercase tracking-wider mb-3
- Fields (compact, stacked):
  - "Reward Text" — text input, text-sm, h-9. Default from context.rewardType or "Get 20% off!"
  - "CTA Button Text" — text input, text-sm, h-9. Default "Claim Now"
  - "Show brand logo" — flex row: label + toggle switch (right-aligned)
- These values should be stored in local state and passed to PreviewPanel via props or a shared editor state.

### PreviewPanel Component
**File:** `src/components/editor/PreviewPanel.jsx`

- flex-1, bg-editor-bg, flex items-center justify-center, flex-col, p-6

**Center: PhoneMockup component**

**PhoneMockup Component:**
**File:** `src/components/editor/PhoneMockup.jsx`

Props: `template`, `primaryColor`, `secondaryColor`, `rewardText`, `ctaText`, `showLogo`, `businessName`, `logoFile`

Renders a phone-shaped frame (w-[280px] h-[520px]) with:
- Outer frame: bg-navy, rounded-[32px], p-2.5, shadow-xl
- Notch: centered at top, w-20 h-4 bg-navy-light rounded-full
- Inner screen: bg-white, rounded-[26px], overflow-hidden, flex flex-col

Inside the screen (top to bottom):
1. **Header bar:** bg set to `primaryColor`, h-12, flex items-center justify-center
   - If showLogo and logoFile exist: show the logo image (h-6, object-contain)
   - Else: show businessName in white, text-sm, font-bold
2. **Game area:** flex-1, bg set to `secondaryColor` with 10% opacity, flex items-center justify-center
   - Show a centered icon representing the template type (large, 64px, primaryColor)
   - Below icon: template name ("Catch Game", "Quiz Time", etc.) in primaryColor, text-lg, font-bold
   - This is the static placeholder — just an icon + label representing the game type
3. **Reward banner:** bg-white, p-3, text-center
   - Reward text: text-sm, font-medium, text-navy
4. **CTA button:** mx-4, mb-4, bg set to `primaryColor`, rounded-lg, py-2.5, text-center
   - CTA text in white, font-bold, text-sm

**Below PhoneMockup:**
- Two toggle pills: "Mobile" / "Banner" (mt-4)
- For prototype: these can just be visual — no layout change needed. Or "Banner" could squish the mockup to 320x100px banner dimensions as a stretch goal.

### AgentPanel Component
**File:** `src/components/editor/AgentPanel.jsx`

- w-80 (320px), bg-white, border-l border-border, flex flex-col

**Header:** h-14, px-4, flex items-center justify-between, border-b border-border
- Left: flex row — Sparkles icon (lucide, teal, 20px) + "PlayAd Studio Agent" text-sm font-bold text-navy, gap-2
- Right: "Clear" text button (text-xs text-text-muted hover:text-text-body). onClick: clear chat history in useChat hook.

**Chat Area:** flex-1, overflow-y-auto, p-4, flex flex-col gap-3
- Scrolls to bottom on new message (useEffect with ref)
- Messages rendered from `messages` array (from useChat hook)
- Agent messages: left-aligned bubble (see DESIGN_SYSTEM.md chat bubble specs)
- User messages: right-aligned bubble
- Loading state: show a typing indicator (three animated dots in an agent bubble)

**Input Bar:** border-t border-border, p-3, flex gap-2
- Text input: flex-1, h-10, text-sm, rounded-lg, border, placeholder "Ask me anything..."
- Send button: teal, w-10 h-10, rounded-lg, SendHorizonal icon (lucide, white, 18px)
- onClick and Enter key: call `sendMessage(inputValue)` from useChat hook, clear input
- Disabled while loading (both input and button show reduced opacity)

**Auto-greeting:** On component mount (useEffect with empty deps), if messages array is empty, push an agent greeting message:
```
`Hi ${context.businessName}! I've set up a ${context.gameType} template using your brand colors. Want me to suggest some reward copy, or would you like to tweak the design?`
```

See AI_AGENT.md for full chat logic and API integration.
