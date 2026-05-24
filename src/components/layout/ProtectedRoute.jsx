import { Navigate } from "react-router-dom";
import { useProject } from "../../context/ProjectContext";

export default function ProtectedRoute({ children }) {
  const { state } = useProject();

  if (!state.businessName || !state.gameType) {
    return <Navigate to="/onboarding/business" replace />;
  }

  return children;
}
