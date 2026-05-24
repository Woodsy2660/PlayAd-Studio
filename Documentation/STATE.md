# STATE.md — State Management & Context

## Architecture

The app uses a single React Context (`ProjectContext`) with a `useReducer` for state management. No external state library is needed.

The context wraps the entire app in `App.jsx` and provides both the state and dispatch function to all screens.

## Initial State

```js
export const initialState = {
  // Screen 3: Business Info
  businessName: "",
  industry: "",
  primaryColor: "#E8A838",
  secondaryColor: "#2A7B88",
  tagline: "",
  logoFile: null,         // base64 string or null

  // Screen 4: Marketing Info
  campaignGoal: "",
  targetAudience: "",
  monthlyBudget: "",
  currentChannels: [],    // string[]

  // Screen 5: Operations
  gameType: "",
  rewardType: "",
  deployChannels: [],     // string[]
};
```

Note: Default colors match the PlayAd Studio brand palette. Users can override during onboarding.

## Action Types & Reducer

```js
export const actions = {
  SET_BUSINESS_INFO: "SET_BUSINESS_INFO",
  SET_MARKETING_INFO: "SET_MARKETING_INFO",
  SET_OPERATIONS_INFO: "SET_OPERATIONS_INFO",
  RESET: "RESET",
};

export function projectReducer(state, action) {
  switch (action.type) {
    case actions.SET_BUSINESS_INFO:
      return {
        ...state,
        businessName: action.payload.businessName,
        industry: action.payload.industry,
        primaryColor: action.payload.primaryColor,
        secondaryColor: action.payload.secondaryColor,
        tagline: action.payload.tagline,
        logoFile: action.payload.logoFile,
      };

    case actions.SET_MARKETING_INFO:
      return {
        ...state,
        campaignGoal: action.payload.campaignGoal,
        targetAudience: action.payload.targetAudience,
        monthlyBudget: action.payload.monthlyBudget,
        currentChannels: action.payload.currentChannels,
      };

    case actions.SET_OPERATIONS_INFO:
      return {
        ...state,
        gameType: action.payload.gameType,
        rewardType: action.payload.rewardType,
        deployChannels: action.payload.deployChannels,
      };

    case actions.RESET:
      return initialState;

    default:
      return state;
  }
}
```

## Context Provider

**File:** `src/context/ProjectContext.jsx`

```jsx
import { createContext, useContext, useReducer } from "react";
import { initialState, projectReducer } from "./projectReducer";

const ProjectContext = createContext(null);

export function ProjectProvider({ children }) {
  const [state, dispatch] = useReducer(projectReducer, initialState);

  return (
    <ProjectContext.Provider value={{ state, dispatch }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("useProject must be used within ProjectProvider");
  }
  return context;
}
```

## Usage in App.jsx

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProjectProvider } from "./context/ProjectContext";
import Landing from "./screens/Landing";
import Welcome from "./screens/Welcome";
import BusinessInfo from "./screens/BusinessInfo";
import MarketingInfo from "./screens/MarketingInfo";
import Operations from "./screens/Operations";
import Editor from "./screens/Editor";
import ProtectedRoute from "./components/layout/ProtectedRoute";

export default function App() {
  return (
    <ProjectProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/onboarding/welcome" element={<Welcome />} />
          <Route path="/onboarding/business" element={<BusinessInfo />} />
          <Route path="/onboarding/marketing" element={<MarketingInfo />} />
          <Route path="/onboarding/operations" element={<Operations />} />
          <Route
            path="/editor"
            element={
              <ProtectedRoute>
                <Editor />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ProjectProvider>
  );
}
```

## ProtectedRoute Component

**File:** `src/components/layout/ProtectedRoute.jsx`

```jsx
import { Navigate } from "react-router-dom";
import { useProject } from "../../context/ProjectContext";

export default function ProtectedRoute({ children }) {
  const { state } = useProject();

  // If onboarding hasn't been completed, redirect
  if (!state.businessName || !state.gameType) {
    return <Navigate to="/onboarding/business" replace />;
  }

  return children;
}
```

## Usage in Screens

### Writing to context (onboarding screens)

```jsx
import { useProject } from "../context/ProjectContext";
import { actions } from "../context/projectReducer";
import { useNavigate } from "react-router-dom";

function BusinessInfo() {
  const { state, dispatch } = useProject();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    businessName: state.businessName || "",
    industry: state.industry || "",
    // ... other fields initialized from state
  });

  const handleNext = () => {
    // Validate
    if (!form.businessName || !form.industry) return;

    // Save to context
    dispatch({
      type: actions.SET_BUSINESS_INFO,
      payload: form,
    });

    // Navigate forward
    navigate("/onboarding/marketing");
  };

  // ... render form
}
```

### Reading from context (editor)

```jsx
import { useProject } from "../context/ProjectContext";
import { useChat } from "../hooks/useChat";

function Editor() {
  const { state } = useProject();
  const { messages, isLoading, sendMessage, addGreeting, clearChat } = useChat(state);

  // state.businessName, state.primaryColor, etc. are available
  // for rendering the preview and building the system prompt
}
```

## Data Flow Diagram

```
Landing → Welcome → BusinessInfo ──dispatch──→ ProjectContext
                     MarketingInfo ─dispatch──→ ProjectContext
                     Operations ───dispatch──→ ProjectContext
                                                    │
                                                    ▼
                                                 Editor
                                                /   |   \
                                    TemplatePanel  Preview  AgentPanel
                                         │          │          │
                                    reads context  reads    reads context
                                    for defaults   context  → system prompt
                                                   for      → API calls
                                                   colors
```

All data flows in one direction. Onboarding writes, editor reads. No circular dependencies.
