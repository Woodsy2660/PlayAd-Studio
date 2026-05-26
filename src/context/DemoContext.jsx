import { createContext, useContext, useReducer, useEffect } from 'react';

const STORAGE_KEY = 'playad-demo-state';

export const initialState = {
  // Scene 1 output
  template: 'stack-bricks', // 'stack-bricks' | 'stack-bakery' | 'stack-burger' | ...
  vertical: 'trades', // 'trades' | 'hospitality' | 'retail' | 'fitness'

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
    ctaText: '', // empty by default; user types "Get 3 free quotes"
    difficulty: 'medium', // 'easy' | 'medium' | 'hard'
  },

  // Scene 4 output
  distribution: {
    networks: {
      meta: true, // pre-toggled on for the demo
      google: false, // user toggles on during the demo
      tiktok: false,
      unity: false,
    },
    dailyBudget: 50,
    durationDays: 14,
    publishedAt: null, // timestamp set on Publish; drives "Live for X minutes"
  },

  // UI-only
  ui: {
    publishModalOpen: false,
    toastVisible: false,
  },

  // Scene 3 — Builder Agent (scripted, no API). Draft input stays local to the
  // component (see STATE.md "What NOT to put in state").
  agent: {
    messages: [], // Array<{ id, role: 'user' | 'agent', text, complete }>
    isStreaming: false,
  },
};

export function reducer(state, action) {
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

    // --- Builder Agent (Scene 3) ---
    // Ids are minted by the caller so it can target AGENT_STREAM_UPDATE at the
    // agent message it just created.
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

const DemoContext = createContext(null);

export function DemoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (!saved) return init;
      const parsed = JSON.parse(saved);
      // Merge the agent slice (added after some sessions were saved) and never
      // resume a half-finished stream after a mid-demo refresh.
      return {
        ...init,
        ...parsed,
        agent: {
          ...init.agent,
          ...(parsed.agent || {}),
          isStreaming: false,
          messages: (parsed.agent?.messages || []).map((m) => ({ ...m, complete: true })),
        },
      };
    } catch {
      return init;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // sessionStorage unavailable (private mode / quota) — demo still runs in-memory
    }
  }, [state]);

  useEffect(() => {
    if (import.meta.env.DEV) {
      window.__demo = state;
    }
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

// --- Selectors (lightweight, no library) ---

export const selectEnabledNetworks = (state) =>
  Object.entries(state.distribution.networks)
    .filter(([, enabled]) => enabled)
    .map(([name]) => name);

export const selectMinutesLive = (state) => {
  if (!state.distribution.publishedAt) return 0;
  return Math.floor((Date.now() - state.distribution.publishedAt) / 60000);
};
