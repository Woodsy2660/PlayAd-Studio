# STATE.md — Demo State Architecture

One context, one reducer, one provider. All state lives in `src/context/DemoContext.jsx`.

---

## Shape

```js
const initialState = {
  // Scene 1 output
  template: 'stack-bricks',   // 'stack-bricks' | 'stack-bakery' | 'stack-burger' | ...
  vertical: 'trades',          // 'trades' | 'hospitality' | 'retail' | 'fitness'

  // Scene 2 output
  brand: {
    name: 'Mason & Co. Bricklayers',
    logoUrl: '/assets/mason-logo.svg',
    primaryColor: '#FF6B1A',
    secondaryColor: '#0D1B3D',
  },

  // Scene 3 output
  creative: {
    headline: 'Mason & Co. Bricklayers',
    ctaText: '',                  // empty by default; user types "Get 3 free quotes"
    difficulty: 'medium',         // 'easy' | 'medium' | 'hard'
  },

  // Scene 4 output
  distribution: {
    networks: {
      meta: true,                 // pre-toggled on for the demo
      google: false,              // user toggles on during the demo
      tiktok: false,
      unity: false,
    },
    dailyBudget: 50,
    durationDays: 14,
    publishedAt: null,            // timestamp set on Publish; drives "Live for X minutes"
  },

  // UI-only
  ui: {
    publishModalOpen: false,
    toastVisible: false,
  },

  // Scene 3 — Builder Agent (scripted, no API)
  agent: {
    messages: [],            // Array<{ id, role: 'user'|'agent', text, complete }>
    isStreaming: false,      // true while a response is revealing word-by-word
  },
};
```

The defaults are deliberately pre-filled with Mason & Co. data, so any route is presentation-ready cold. If the presenter jumps directly to `/analytics`, the dashboard still renders with the Mason narrative intact.

---

## Reducer actions

```js
function reducer(state, action) {
  switch (action.type) {
    case 'SELECT_TEMPLATE':
      return { ...state, template: action.template, vertical: action.vertical };

    case 'UPDATE_BRAND':
      return { ...state, brand: { ...state.brand, [action.field]: action.value } };

    case 'UPDATE_CREATIVE':
      return { ...state, creative: { ...state.creative, [action.field]: action.value } };

    case 'TOGGLE_NETWORK':
      return {
        ...state,
        distribution: {
          ...state.distribution,
          networks: {
            ...state.distribution.networks,
            [action.network]: !state.distribution.networks[action.network],
          },
        },
      };

    case 'OPEN_PUBLISH_MODAL':
      return { ...state, ui: { ...state.ui, publishModalOpen: true } };

    case 'CLOSE_PUBLISH_MODAL':
      return { ...state, ui: { ...state.ui, publishModalOpen: false } };

    case 'PUBLISH':
      return {
        ...state,
        distribution: { ...state.distribution, publishedAt: Date.now() },
        ui: { ...state.ui, publishModalOpen: false, toastVisible: true },
      };

    case 'DISMISS_TOAST':
      return { ...state, ui: { ...state.ui, toastVisible: false } };

    // Builder Agent — ids are minted by the caller so it can target the
    // follow-up AGENT_STREAM_UPDATE at the agent message it just created.
    case 'AGENT_SUBMIT': {
      const userMsg = { id: action.userId, role: 'user', text: action.text, complete: true };
      const agentMsg = { id: action.agentId, role: 'agent', text: '', complete: false };
      return {
        ...state,
        agent: {
          ...state.agent,
          messages: [...state.agent.messages, userMsg, agentMsg],
          isStreaming: true,
        },
      };
    }

    case 'AGENT_STREAM_UPDATE':
      return {
        ...state,
        agent: {
          ...state.agent,
          messages: state.agent.messages.map((m) =>
            m.id === action.id ? { ...m, text: action.text, complete: action.complete } : m,
          ),
          isStreaming: !action.complete,
        },
      };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}
```

Ten action types total. The agent's *content* changes (CTA copy, colour, difficulty)
reuse `UPDATE_CREATIVE` / `UPDATE_BRAND` — no per-mutation action types. If you need
an eleventh, ask before adding it.

---

## Provider + hook

```jsx
// src/context/DemoContext.jsx
import { createContext, useContext, useReducer, useEffect } from 'react';

const DemoContext = createContext(null);
const STORAGE_KEY = 'playad-demo-state';

export function DemoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <DemoContext.Provider value={{ state, dispatch }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used inside <DemoProvider>');
  return ctx;
}
```

**Persistence:** `sessionStorage`, not `localStorage`. Page refresh during the presentation keeps state. Closing the browser tab clears it — the next demo starts clean.

**Why not localStorage:** because the presenter may want to start fresh for the second take, and they shouldn't have to remember to clear browser storage between runs.

---

## Read/write map

| Scene | Reads | Writes |
|-------|-------|--------|
| 1 — Templates | `template` (for selected state) | `SELECT_TEMPLATE` |
| 2 — Brand | `brand.*` (form fields), `template` (breadcrumb), Phone needs `brand`, `creative`, `template` | `UPDATE_BRAND` per field |
| 3 — Builder | `brand`, `creative`, `template`, `agent.messages`, `agent.isStreaming` | `UPDATE_CREATIVE` per field, `OPEN_PUBLISH_MODAL`, `AGENT_SUBMIT`, `AGENT_STREAM_UPDATE` (+ the agent's scripted `UPDATE_CREATIVE`/`UPDATE_BRAND` mutations) |
| 4 — Publish modal | `distribution`, `creative.headline` (for "Publish to N networks" count) | `TOGGLE_NETWORK`, `PUBLISH`, `CLOSE_PUBLISH_MODAL` |
| 5 — Analytics | `brand.name`, `creative`, `distribution`, `distribution.publishedAt` | `DISMISS_TOAST` |

No scene reads or writes outside its row. If a component needs data that isn't here, it's the wrong component for the job.

---

## Selectors (lightweight, no library)

Two cases worth pre-computing:

```js
// in src/context/DemoContext.jsx, exported separately
export const selectEnabledNetworks = (state) =>
  Object.entries(state.distribution.networks)
    .filter(([, enabled]) => enabled)
    .map(([name]) => name);

export const selectMinutesLive = (state) => {
  if (!state.distribution.publishedAt) return 0;
  return Math.floor((Date.now() - state.distribution.publishedAt) / 60000);
};
```

Used by the PublishModal button label and the Analytics page header respectively.

---

## What NOT to put in state

- **Form input draft values** — keep them local with `useState` inside the BrandKit and Builder components. Only commit to context on blur or after a 100ms debounce. Otherwise every keystroke causes the phone iframe to thrash.
- **Animation state** — Framer Motion handles its own. Don't track "isAnimating" in context.
- **Timer ticks for `selectMinutesLive`** — re-compute on render, not as state. The Analytics page can `useEffect` with a 30-second interval to force re-render if you want the "minutes live" counter to update.
- **Hover states, focus rings, scroll positions** — all local.

---

## Debugging

Stick this in a `useEffect` somewhere during development:

```js
useEffect(() => {
  if (import.meta.env.DEV) {
    window.__demo = state;
  }
}, [state]);
```

Then you can inspect `window.__demo` from the browser console without React DevTools.

Remove (or guard behind `import.meta.env.DEV` as above) before the final build.
