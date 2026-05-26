import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DemoProvider } from './context/DemoContext';
import AppShell from './components/layout/AppShell';
import Welcome from './screens/Welcome';
import Login from './screens/Login';
import TemplateGallery from './screens/TemplateGallery';
import BrandKit from './screens/BrandKit';
import Builder from './screens/Builder';
import Analytics from './screens/Analytics';

export default function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/welcome" replace />} />

          {/* Decorative auth — full-bleed, outside the AppShell */}
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Login />} />

          {/* App scenes — every route is directly reachable, no auth gating */}
          <Route element={<AppShell />}>
            <Route path="/templates" element={<TemplateGallery />} />
            <Route path="/brand" element={<BrandKit />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/analytics" element={<Analytics />} />
          </Route>

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Routes>
      </BrowserRouter>
    </DemoProvider>
  );
}
