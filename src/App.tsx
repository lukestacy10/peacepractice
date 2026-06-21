import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { PaperGrain } from "./components/ui/PaperGrain";
import { useJourney } from "./state/journey";
import { AppShell } from "./components/app/AppShell";
import Landing from "./pages/Landing";
import Onboard from "./pages/Onboard";
import About from "./pages/About";
import Today from "./pages/app/Today";
import Circles from "./pages/app/Circles";
import Communities from "./pages/app/Communities";
import Friends from "./pages/app/Friends";
import You from "./pages/app/You";

export default function App() {
  const { onboarded } = useJourney();
  const location = useLocation();

  return (
    <div className="paper-grain relative min-h-screen">
      <PaperGrain />
      <div className="relative z-10">
        <Routes location={location}>
          {/* Public entry */}
          <Route path="/" element={onboarded ? <Navigate to="/today" replace /> : <Landing />} />
          <Route path="/onboard" element={<Onboard />} />
          <Route path="/about" element={<About />} />

          {/* The app — wrapped in the persistent shell. */}
          <Route element={onboarded ? <AppShell /> : <Navigate to="/onboard" replace />}>
            <Route path="/today" element={<Today />} />
            <Route path="/circles" element={<Circles />} />
            <Route path="/communities" element={<Communities />} />
            <Route path="/friends" element={<Friends />} />
            <Route path="/you" element={<You />} />
          </Route>

          {/* Legacy paths fold into the app. */}
          <Route path="/practice" element={<Navigate to="/today" replace />} />
          <Route path="/journey" element={<Navigate to="/you" replace />} />
          <Route path="/community" element={<Navigate to="/communities" replace />} />
          <Route path="*" element={<Navigate to={onboarded ? "/today" : "/"} replace />} />
        </Routes>
      </div>
    </div>
  );
}
