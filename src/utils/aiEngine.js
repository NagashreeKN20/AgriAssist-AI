
const crops = [
  { name: "Rice", soil: ["Clay", "Loamy"], minRain: 100, minTemp: 20, maxTemp: 35, minPH: 5, maxPH: 7 },
  { name: "Maize", soil: ["Loamy", "Sandy"], minRain: 50, minTemp: 18, maxTemp: 35, minPH: 5.5, maxPH: 7.5 },
  { name: "Ragi", soil: ["Red", "Sandy"], minRain: 30, minTemp: 20, maxTemp: 35, minPH: 5, maxPH: 7.5 },
  { name: "Cotton", soil: ["Black", "Loamy"], minRain: 50, minTemp: 21, maxTemp: 38, minPH: 5.5, maxPH: 8 },
  { name: "Groundnut", soil: ["Sandy", "Red"], minRain: 40, minTemp: 20, maxTemp: 35, minPH: 5.5, maxPH: 7.5 },
  { name: "Sugarcane", soil: ["Loamy", "Clay"], minRain: 100, minTemp: 20, maxTemp: 35, minPH: 6, maxPH: 8 }
];

export function recommendCrops(input) {
  return crops
    .map(crop => {
      let score = 0;

      if (crop.soil.includes(input.soil)) score += 40;
      if (input.rainfall >= crop.minRain) score += 25;
      if (input.temperature >= crop.minTemp && input.temperature <= crop.maxTemp) score += 20;
      if (input.ph >= crop.minPH && input.ph <= crop.maxPH) score += 15;

      return { ...crop, score };
    })
    .filter(crop => crop.score > 0)
    .sort((a, b) => b.score - a.score);
}
