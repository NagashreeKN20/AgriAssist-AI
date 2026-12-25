
import { useState } from "react";
import { Droplets } from "lucide-react";

function Irrigation() {
  const [moisture, setMoisture] = useState(30);
  const [crop, setCrop] = useState("Rice");
  const [advice, setAdvice] = useState("");

  const analyze = () => {
    if (moisture < 30) {
      setAdvice("Soil moisture is low. Irrigation may be required. Check crop water needs before watering.");
    } else if (moisture < 60) {
      setAdvice("Soil moisture is moderate. Monitor the field and check again before irrigation.");
    } else {
      setAdvice("Soil moisture is relatively high. Avoid unnecessary watering and monitor drainage.");
    }
  };

  return (
    <div className="dashboard">
      <h1>Smart Irrigation 💧</h1>
      <p>Get irrigation guidance based on soil moisture.</p>

      <div className="info-card">
        <Droplets size={35} color="green" />

        <h3>Select Crop</h3>
        <select value={crop} onChange={e => setCrop(e.target.value)}>
          {["Rice", "Maize", "Ragi", "Cotton", "Groundnut"].map(c =>
            <option key={c}>{c}</option>
          )}
        </select>

        <h3>Soil Moisture: {moisture}%</h3>
        <input
          type="range"
          min="0"
          max="100"
          value={moisture}
          onChange={e => setMoisture(Number(e.target.value))}
        />

        <button className="action-btn" onClick={analyze}>
          Get Irrigation Advice
        </button>

        {advice && (
          <div className="crop-result">
            <p><strong>{crop}:</strong> {advice}</p>
          </div>
        )}
        <p>Illustrative moisture-based guidance. Actual irrigation needs depend on crop, soil and weather.</p>
      </div>
    </div>
  );
}

export default Irrigation;
