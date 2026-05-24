# CLAUDE.md — PlayAd Studio Build Guide

## Project Overview

PlayAd Studio is a React web application prototype for a self-serve platform that lets brands create interactive playable advertisements. This is a university project (INFS2030 Digital Business) — the goal is a working demo, not production software.

The app has two phases:
1. **Onboarding** (5 screens): Landing → Welcome carousel → Business info form → Marketing info form → Operations form
2. **Editor** (1 screen): 3-panel workspace with template sidebar, static game preview, and AI chat agent

The AI agent is powered by the Anthropic API (claude-sonnet-4-20250514) and uses onboarding data as context to help users build their ad.

## Tech Stack

| Layer | Choice | Version |
|-------|--------|---------|
| Framework | React | 18 |
| Build tool | Vite | latest |
| Language | JavaScript (no TypeScript) | ES2022 |
| Styling | Tailwind CSS | 3.x |
| Routing | React Router | 6.x |
| Animation | Framer Motion | 11.x |
| Icons | Lucide React | latest |
| Fonts | DM Sans, JetBrains Mono | Google Fonts CDN |
| AI | Anthropic API | claude-sonnet-4-20250514 |
| State | React Context + useReducer | built-in |

## Project Setup Commands

```bash
npm create vite@latest playad-studio -- --template react
cd playad-studio
npm install
npm install react-router-dom framer-motion lucide-react
npm install -D tailwindcss @tailwindcss/vite
```

### Tailwind v4 Setup (via Vite plugin)

In `vite.config.js`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

In `src/index.css`:
```css
@import "tailwindcss";
```

### Font Loading

Add to `index.html` `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### Environment Variables

Create `.env` in project root:
```
VITE_ANTHROPIC_API_KEY=sk-ant-xxxxx
```

Access in code: `import.meta.env.VITE_ANTHROPIC_API_KEY`

## File Structure

```
playad-studio/
├── index.html
├── .env
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx                  # ReactDOM.createRoot, BrowserRouter wrapper
│   ├── App.jsx                   # Route definitions, ProjectProvider wrapper
│   ├── index.css                 # Tailwind import + custom CSS variables + global styles
│   │
│   ├── context/
│   │   └── ProjectContext.jsx    # Context provider, reducer, initial state
│   │
│   ├── screens/
│   │   ├── Landing.jsx           # Screen 1: Hero landing page
│   │   ├── Welcome.jsx           # Screen 2: 3-slide onboarding carousel
│   │   ├── BusinessInfo.jsx      # Screen 3: Business details form
│   │   ├── MarketingInfo.jsx     # Screen 4: Campaign goals form
│   │   ├── Operations.jsx        # Screen 5: Game type & preferences form
│   │   └── Editor.jsx            # Screen 6: Main 3-panel editor workspace
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── OnboardingShell.jsx    # Shared onboarding wrapper (progress bar, card, nav buttons)
│   │   │   └── ProtectedRoute.jsx     # Redirects to /onboarding/business if context incomplete
│   │   │
│   │   ├── onboarding/
│   │   │   ├── ProgressBar.jsx        # 3-step progress indicator
│   │   │   ├── PillSelector.jsx       # Reusable single/multi-select pill chips
│   │   │   ├── CardSelector.jsx       # Visual card grid selector (game types)
│   │   │   └── FileUpload.jsx         # Drag-and-drop logo upload zone
│   │   │
│   │   └── editor/
│   │       ├── Navbar.jsx             # Top dark navbar with logo + export button
│   │       ├── TemplatePanel.jsx      # Left panel: template grid + customise inputs
│   │       ├── PreviewPanel.jsx       # Center panel: phone mockup + static game preview
│   │       ├── AgentPanel.jsx         # Right panel: AI chat interface
│   │       └── PhoneMockup.jsx        # Phone frame SVG wrapper component
│   │
│   ├── hooks/
│   │   └── useChat.js            # Chat logic: message history, API calls, loading state
│   │
│   └── utils/
│       ├── api.js                # Anthropic API fetch wrapper
│       └── systemPrompt.js       # Builds system prompt from ProjectContext
```

## Build Order

Follow this sequence. Complete each phase before moving to the next.

### Phase 1: Foundation
1. Scaffold Vite + React project
2. Install all dependencies
3. Configure Tailwind with custom theme (see DESIGN_SYSTEM.md)
4. Set up Google Fonts in index.html
5. Set up React Router in App.jsx with all 6 routes
6. Create ProjectContext with initial state and reducer
7. Create OnboardingShell layout component

### Phase 2: Onboarding Screens (build in order)
8. Landing screen
9. Welcome carousel screen
10. BusinessInfo form screen
11. MarketingInfo form screen
12. Operations form screen
- Each screen should save its data to ProjectContext before navigating forward
- Test the full onboarding flow end-to-end before proceeding

### Phase 3: Editor Foundation
13. Editor screen layout (3-panel CSS grid)
14. Navbar component
15. TemplatePanel with template grid (selection only, no customise section yet)
16. PreviewPanel with PhoneMockup (static placeholder initially)
17. Wire template selection → preview update

### Phase 4: AI Agent
18. Create utils/api.js with Anthropic fetch wrapper
19. Create utils/systemPrompt.js that reads ProjectContext
20. Create useChat hook with message array, sendMessage function, loading state
21. Build AgentPanel UI (chat bubbles, input bar, auto-scroll)
22. Wire auto-greeting message on editor mount
23. Test full flow: onboarding → editor → agent chat with context

### Phase 5: Polish
24. Add Framer Motion page transitions to onboarding
25. Add customise section to TemplatePanel (reward text, CTA text, logo toggle)
26. Wire customise inputs → preview panel updates
27. Add loading/error states for API calls
28. Responsive tweaks (if time permits — desktop-first is fine for demo)
29. Deploy to Vercel

## Key Implementation Notes

### API Calls
- Non-streaming. Send full message history each call.
- Max tokens: 300 (keep responses short for chat feel)
- Handle errors gracefully — show "Something went wrong, try again" in chat
- See AI_AGENT.md for full API spec

### State Flow
- Onboarding screens write to ProjectContext via dispatch actions
- Editor reads from ProjectContext for preview rendering and agent system prompt
- Chat history lives in useChat hook (local state), not in ProjectContext
- No localStorage persistence needed — it's a demo

### Styling
- Tailwind utility classes for layout, spacing, sizing
- Custom CSS variables for brand colors (defined in index.css, extended in Tailwind config)
- No component library (no shadcn, no MUI) — all custom components
- See DESIGN_SYSTEM.md for all tokens and component patterns

### Navigation
- React Router `useNavigate()` for programmatic navigation
- Onboarding screens navigate forward on "Next" click after saving to context
- "Back" buttons navigate to previous route
- No browser back-button handling needed for prototype
- ProtectedRoute on /editor checks that businessName exists in context

## Supporting Documentation

Read these files for detailed specs:
- `DESIGN_SYSTEM.md` — All color tokens, typography, spacing, component patterns
- `SCREENS.md` — Screen-by-screen layout, content, and interaction specs
- `AI_AGENT.md` — API integration, system prompt template, chat behavior rules
