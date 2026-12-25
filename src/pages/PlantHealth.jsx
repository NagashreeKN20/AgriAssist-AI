
import { useState } from "react";

function PlantHealth() {
  const [symptom, setSymptom] = useState("Yellow leaves");
  const [result, setResult] = useState("");

  const analyze = () => {
    const advice = {
      "Yellow leaves": "Possible nutrient deficiency or watering issue. Check soil moisture and nutrient levels.",
      "Brown spots": "Possible fungal or bacterial leaf disease. Inspect affected leaves and avoid overhead watering.",
      "Wilting": "Possible water stress, root damage or disease. Check soil moisture and roots.",
      "Holes in leaves": "Possible insect damage. Inspect both sides of leaves for pests."
    };

    setResult(advice[symptom]);
  };

  return (
    <div className="dashboard">
      <h1>Plant Health Assistant 🌿</h1>
      <p>Select a plant symptom to receive preliminary guidance.</p>

      <div className="info-card">
        <h3>Select Plant Symptom</h3>

        <select value={symptom} onChange={e => setSymptom(e.target.value)}>
          {["Yellow leaves", "Brown spots", "Wilting", "Holes in leaves"].map(s =>
            <option key={s}>{s}</option>
          )}
        </select>

        <button className="action-btn" onClick={analyze}>
          Analyze Symptoms
        </button>

        {result && (
          <div className="crop-result">
            <h3>Assistant's Guidance</h3>
            <p>{result}</p>
          </div>
        )}

        <p>Preliminary guidance only, not a confirmed plant disease diagnosis.</p>
      </div>
    </div>
  );
}

export default PlantHealth;
