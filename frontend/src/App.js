import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import EmergencyHotline from "./pages/EmergencyHotline";
import ReportIncident from "./pages/ReportIncident";
import GeoTagCamera from "./pages/GeoTagCamera";
import TyphoonDashboard from "./pages/TyphoonDashboard";
import PioDuranMap from "./pages/PioDuranMap";
import DisasterGuidelines from "./pages/DisasterGuidelines";
import SupportResources from "./pages/SupportResources";
import EmergencyPlan from "./pages/EmergencyPlan";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/emergency-hotline" element={<EmergencyHotline />} />
          <Route path="/report-incident" element={<ReportIncident />} />
          <Route path="/geotag-camera" element={<GeoTagCamera />} />
          <Route path="/typhoon-dashboard" element={<TyphoonDashboard />} />
          <Route path="/map" element={<PioDuranMap />} />
          <Route path="/disaster-guidelines" element={<DisasterGuidelines />} />
          <Route path="/support-resources" element={<SupportResources />} />
          <Route path="/emergency-plan" element={<EmergencyPlan />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
