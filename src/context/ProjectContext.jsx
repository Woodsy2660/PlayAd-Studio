import { createContext, useContext, useReducer } from "react";

export const initialState = {
  // Screen 3: Business Info
  businessName: "Demo Business",
  industry: "retail",
  primaryColor: "#E8A838",
  secondaryColor: "#2A7B88",
  tagline: "Your Demo Tagline",
  logoFile: null,

  // Screen 4: Marketing Info
  campaignGoal: "brand_awareness",
  targetAudience: "millennials",
  monthlyBudget: "1000-5000",
  currentChannels: ["social", "email"],

  // Screen 5: Operations
  gameType: "spin-wheel",
  rewardType: "discount",
  deployChannels: ["website", "email"],
};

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
