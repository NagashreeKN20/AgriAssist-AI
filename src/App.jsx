
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import CropRecommendation from "./pages/CropRecommendation";
import PlantHealth from "./pages/PlantHealth";
import Irrigation from "./pages/Irrigation";
import Weather from "./pages/Weather";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const pages = {
    Dashboard: <Dashboard />,
    "Crop Recommendation": <CropRecommendation />,
    "Plant Health": <PlantHealth />,
    "Smart Irrigation": <Irrigation />,
    Weather: <Weather />
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Navbar />
        {pages[activePage] || <Dashboard />}
      </main>
    </div>
  );
}

export default App;
