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
          <Route path="/editor" element={<Editor />} />
        </Routes>
      </BrowserRouter>
    </ProjectProvider>
  );
}
