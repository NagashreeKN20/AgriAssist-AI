
import { useState } from "react";
import { recommendCrops } from "../utils/aiEngine";
import { Sprout } from "lucide-react";

function CropRecommendation() {
  const [soil, setSoil] = useState("Loamy");
  const [temperature, setTemperature] = useState(28);
  const [rainfall, setRainfall] = useState(100);
  const [ph, setPh] = useState(6.5);
  const [results, setResults] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setResults(recommendCrops({
      soil,
      temperature: Number(temperature),
      rainfall: Number(rainfall),
      ph: Number(ph)
    }));
  };

  return (
    <div className="dashboard">
      <h1>AI Crop Recommendation 🌱</h1>
      <p>Enter your farm conditions to find suitable crops.</p>

      <form className="info-card" onSubmit={handleSubmit}>
        <p>Soil Type</p>
        <select value={soil} onChange={e => setSoil(e.target.value)}>
          {["Loamy", "Clay", "Sandy", "Red", "Black"].map(s =>
            <option key={s}>{s}</option>
          )}
        </select>

        <p>Temperature (°C)</p>
        <input type="number" value={temperature} onChange={e => setTemperature(e.target.value)} required />

        <p>Annual Rainfall (mm)</p>
        <input type="number" value={rainfall} onChange={e => setRainfall(e.target.value)} required />

        <p>Soil pH</p>
        <input type="number" min="0" max="14" step="0.1" value={ph} onChange={e => setPh(e.target.value)} required />

        <button className="action-btn" type="submit">Get AI Recommendations</button>
      </form>

      {results.length > 0 && (
        <div className="info-card results">
          <h2>Recommended Crops</h2>
          {results.map((crop, index) => (
            <div className="crop-result" key={crop.name}>
              <Sprout color="green" />
              <div>
                <h3>{index + 1}. {crop.name}</h3>
                <p>Suitability score: {crop.score}%</p>
              </div>
            </div>
          ))}
          <p>Prototype recommendations only. Verify suitability with local agricultural experts.</p>
        </div>
      )}

      {results.length === 0 && (
        <p className="info-card">Enter your farm conditions and click Get AI Recommendations.</p>
      )}
    </div>
  );
}

export default CropRecommendation;
