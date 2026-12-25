
import { useState } from "react";
import { CloudSun, Thermometer, CloudRain } from "lucide-react";

function Weather() {
  const [temperature, setTemperature] = useState(28);
  const [rainfall, setRainfall] = useState(10);
  const [advice, setAdvice] = useState("");

  const checkWeather = () => {
    if (rainfall > 50) {
      setAdvice("High rainfall entered. Monitor field drainage and avoid unnecessary irrigation.");
    } else if (temperature > 35) {
      setAdvice("High temperature entered. Monitor crops for heat stress and check soil moisture.");
    } else {
      setAdvice("Conditions entered. Continue regular crop and soil monitoring.");
    }
  };

  return (
    <div className="dashboard">
      <h1>Weather & Farming 🌤️</h1>
      <p>Enter weather values to get farming guidance.</p>

      <div className="info-card">
        <CloudSun size={35} color="green" />

        <h3><Thermometer size={18} /> Temperature (°C)</h3>
        <input type="number" value={temperature}
          onChange={e => setTemperature(Number(e.target.value))} />

        <h3><CloudRain size={18} /> Rainfall (mm)</h3>
        <input type="number" min="0" value={rainfall}
          onChange={e => setRainfall(Number(e.target.value))} />

        <button className="action-btn" onClick={checkWeather}>
          Get Farming Advice
        </button>

        {advice && <div className="crop-result">{advice}</div>}
        <p>Manually entered values, not a live weather forecast.</p>
      </div>
    </div>
  );
}

export default Weather;
