export interface District {
  name: string;
  avgAQI: number;
  minAQI: number;
  maxAQI: number;
  fertilityScore: number;
  fertilityLevel: "High" | "Medium" | "Low";
  nScore: number;
  pScore: number;
  kScore: number;
  ocScore: number;
  phDominant: string;
  salinityPct: number;
  znDeficiencyPct: number;
  feDeficiencyPct: number;
  soilType: "Loamy" | "Black" | "Clay" | "Sandy";
  humidityEstimate: number;
  latitude: number;
  longitude: number;
}

export const districts: District[] = [
  { name: "Chandrapur", avgAQI: 134.2, minAQI: 112.5, maxAQI: 158.3, fertilityScore: 38.5, fertilityLevel: "Low", nScore: 35.2, pScore: 42.1, kScore: 38.8, ocScore: 37.9, phDominant: "Slightly Acidic", salinityPct: 3.8, znDeficiencyPct: 18.2, feDeficiencyPct: 12.1, soilType: "Black", humidityEstimate: 58.3, latitude: 19.9615, longitude: 79.2961 },
  { name: "Amravati", avgAQI: 118.4, minAQI: 98.2, maxAQI: 142.7, fertilityScore: 42.1, fertilityLevel: "Medium", nScore: 45.6, pScore: 39.8, kScore: 41.2, ocScore: 41.8, phDominant: "Neutral", salinityPct: 4.5, znDeficiencyPct: 15.3, feDeficiencyPct: 10.8, soilType: "Black", humidityEstimate: 55.2, latitude: 20.9374, longitude: 77.7796 },
  { name: "Akola", avgAQI: 112.8, minAQI: 92.1, maxAQI: 135.4, fertilityScore: 40.3, fertilityLevel: "Medium", nScore: 43.1, pScore: 37.5, kScore: 39.6, ocScore: 40.9, phDominant: "Slightly Alkaline", salinityPct: 6.2, znDeficiencyPct: 16.7, feDeficiencyPct: 11.5, soilType: "Black", humidityEstimate: 52.8, latitude: 20.7002, longitude: 77.0082 },
  { name: "Pune", avgAQI: 96.7, minAQI: 82.3, maxAQI: 115.3, fertilityScore: 45.2, fertilityLevel: "Medium", nScore: 52.3, pScore: 38.5, kScore: 42.1, ocScore: 48.0, phDominant: "Neutral", salinityPct: 5.2, znDeficiencyPct: 12.5, feDeficiencyPct: 8.3, soilType: "Clay", humidityEstimate: 62.5, latitude: 18.5204, longitude: 73.8567 },
  { name: "Mumbai", avgAQI: 156.3, minAQI: 128.7, maxAQI: 189.5, fertilityScore: 32.8, fertilityLevel: "Low", nScore: 30.5, pScore: 28.9, kScore: 35.2, ocScore: 36.6, phDominant: "Slightly Alkaline", salinityPct: 12.8, znDeficiencyPct: 22.1, feDeficiencyPct: 15.6, soilType: "Sandy", humidityEstimate: 78.5, latitude: 19.076, longitude: 72.8777 },
  { name: "Nashik", avgAQI: 88.5, minAQI: 72.3, maxAQI: 108.9, fertilityScore: 55.6, fertilityLevel: "Medium", nScore: 58.2, pScore: 52.1, kScore: 54.8, ocScore: 57.3, phDominant: "Neutral", salinityPct: 3.1, znDeficiencyPct: 8.9, feDeficiencyPct: 6.2, soilType: "Loamy", humidityEstimate: 58.9, latitude: 19.9975, longitude: 73.7898 },
  { name: "Nagpur", avgAQI: 142.6, minAQI: 118.4, maxAQI: 172.3, fertilityScore: 36.9, fertilityLevel: "Low", nScore: 38.4, pScore: 33.2, kScore: 36.5, ocScore: 39.5, phDominant: "Slightly Alkaline", salinityPct: 5.8, znDeficiencyPct: 19.5, feDeficiencyPct: 13.8, soilType: "Clay", humidityEstimate: 54.6, latitude: 21.1458, longitude: 79.0882 },
  { name: "Thane", avgAQI: 148.9, minAQI: 122.5, maxAQI: 178.6, fertilityScore: 35.4, fertilityLevel: "Low", nScore: 33.8, pScore: 31.5, kScore: 37.2, ocScore: 39.1, phDominant: "Slightly Alkaline", salinityPct: 9.5, znDeficiencyPct: 20.3, feDeficiencyPct: 14.2, soilType: "Clay", humidityEstimate: 75.2, latitude: 19.2183, longitude: 72.9781 },
  { name: "Aurangabad", avgAQI: 105.3, minAQI: 88.6, maxAQI: 125.8, fertilityScore: 43.7, fertilityLevel: "Medium", nScore: 46.8, pScore: 40.2, kScore: 43.5, ocScore: 44.3, phDominant: "Neutral", salinityPct: 4.8, znDeficiencyPct: 14.1, feDeficiencyPct: 9.7, soilType: "Clay", humidityEstimate: 50.3, latitude: 19.8762, longitude: 75.3433 },
  { name: "Solapur", avgAQI: 102.1, minAQI: 85.4, maxAQI: 122.3, fertilityScore: 41.5, fertilityLevel: "Medium", nScore: 44.2, pScore: 38.9, kScore: 40.8, ocScore: 42.1, phDominant: "Slightly Alkaline", salinityPct: 7.3, znDeficiencyPct: 15.8, feDeficiencyPct: 11.2, soilType: "Clay", humidityEstimate: 48.6, latitude: 17.6599, longitude: 75.9064 },
  { name: "Kolhapur", avgAQI: 72.4, minAQI: 58.2, maxAQI: 89.6, fertilityScore: 62.8, fertilityLevel: "High", nScore: 65.3, pScore: 58.9, kScore: 62.1, ocScore: 65.0, phDominant: "Slightly Acidic", salinityPct: 2.5, znDeficiencyPct: 6.8, feDeficiencyPct: 4.5, soilType: "Loamy", humidityEstimate: 68.4, latitude: 16.705, longitude: 74.2433 },
  { name: "Sangli", avgAQI: 78.6, minAQI: 62.5, maxAQI: 96.8, fertilityScore: 58.3, fertilityLevel: "Medium", nScore: 60.1, pScore: 55.6, kScore: 57.8, ocScore: 59.7, phDominant: "Neutral", salinityPct: 3.4, znDeficiencyPct: 7.9, feDeficiencyPct: 5.8, soilType: "Loamy", humidityEstimate: 62.1, latitude: 16.8524, longitude: 74.5815 },
  { name: "Satara", avgAQI: 68.9, minAQI: 52.3, maxAQI: 85.4, fertilityScore: 64.5, fertilityLevel: "High", nScore: 67.8, pScore: 61.2, kScore: 63.5, ocScore: 65.5, phDominant: "Slightly Acidic", salinityPct: 2.1, znDeficiencyPct: 5.6, feDeficiencyPct: 3.9, soilType: "Loamy", humidityEstimate: 65.8, latitude: 17.686, longitude: 74.0183 },
  { name: "Ratnagiri", avgAQI: 45.2, minAQI: 32.1, maxAQI: 58.6, fertilityScore: 71.3, fertilityLevel: "High", nScore: 72.5, pScore: 68.9, kScore: 70.2, ocScore: 73.6, phDominant: "Slightly Acidic", salinityPct: 4.2, znDeficiencyPct: 4.2, feDeficiencyPct: 2.8, soilType: "Loamy", humidityEstimate: 82.3, latitude: 16.9902, longitude: 73.312 },
  { name: "Ahmednagar", avgAQI: 92.4, minAQI: 76.8, maxAQI: 112.5, fertilityScore: 48.9, fertilityLevel: "Medium", nScore: 51.2, pScore: 45.8, kScore: 48.3, ocScore: 50.3, phDominant: "Neutral", salinityPct: 5.6, znDeficiencyPct: 11.3, feDeficiencyPct: 7.8, soilType: "Clay", humidityEstimate: 55.4, latitude: 19.0948, longitude: 74.7480 },
  { name: "Jalgaon", avgAQI: 108.7, minAQI: 90.3, maxAQI: 130.2, fertilityScore: 44.1, fertilityLevel: "Medium", nScore: 47.5, pScore: 41.3, kScore: 43.8, ocScore: 43.8, phDominant: "Slightly Alkaline", salinityPct: 5.9, znDeficiencyPct: 13.6, feDeficiencyPct: 9.4, soilType: "Clay", humidityEstimate: 52.1, latitude: 21.0077, longitude: 75.5626 },
  { name: "Dhule", avgAQI: 98.3, minAQI: 80.5, maxAQI: 118.9, fertilityScore: 39.8, fertilityLevel: "Low", nScore: 41.2, pScore: 36.5, kScore: 40.1, ocScore: 41.4, phDominant: "Slightly Alkaline", salinityPct: 6.8, znDeficiencyPct: 17.2, feDeficiencyPct: 12.5, soilType: "Sandy", humidityEstimate: 48.9, latitude: 20.9042, longitude: 74.7749 },
  { name: "Nandurbar", avgAQI: 82.1, minAQI: 65.4, maxAQI: 98.7, fertilityScore: 46.7, fertilityLevel: "Medium", nScore: 49.3, pScore: 43.8, kScore: 46.2, ocScore: 47.5, phDominant: "Neutral", salinityPct: 3.9, znDeficiencyPct: 10.5, feDeficiencyPct: 7.2, soilType: "Sandy", humidityEstimate: 56.3, latitude: 21.3691, longitude: 74.2394 },
  { name: "Beed", avgAQI: 95.6, minAQI: 78.9, maxAQI: 115.8, fertilityScore: 42.6, fertilityLevel: "Medium", nScore: 44.8, pScore: 39.5, kScore: 42.8, ocScore: 43.3, phDominant: "Neutral", salinityPct: 5.4, znDeficiencyPct: 14.8, feDeficiencyPct: 10.2, soilType: "Clay", humidityEstimate: 50.8, latitude: 18.9891, longitude: 75.7601 },
  { name: "Latur", avgAQI: 89.2, minAQI: 72.5, maxAQI: 108.4, fertilityScore: 47.8, fertilityLevel: "Medium", nScore: 50.5, pScore: 44.2, kScore: 47.5, ocScore: 49.0, phDominant: "Neutral", salinityPct: 4.6, znDeficiencyPct: 12.1, feDeficiencyPct: 8.5, soilType: "Black", humidityEstimate: 52.4, latitude: 18.4088, longitude: 76.5604 },
  { name: "Osmanabad", avgAQI: 86.8, minAQI: 70.2, maxAQI: 105.3, fertilityScore: 50.2, fertilityLevel: "Medium", nScore: 53.1, pScore: 47.5, kScore: 49.8, ocScore: 50.4, phDominant: "Neutral", salinityPct: 4.1, znDeficiencyPct: 10.8, feDeficiencyPct: 7.6, soilType: "Clay", humidityEstimate: 54.2, latitude: 18.186, longitude: 76.0421 },
];

export function getAQICategory(aqi: number): { label: string; color: string; bgClass: string } {
  if (aqi <= 50) return { label: "Good", color: "aqi-good", bgClass: "aqi-good-bg" };
  if (aqi <= 100) return { label: "Moderate", color: "aqi-moderate", bgClass: "aqi-moderate-bg" };
  if (aqi <= 150) return { label: "Unhealthy for Sensitive", color: "aqi-unhealthy-sensitive", bgClass: "aqi-unhealthy-sensitive-bg" };
  if (aqi <= 200) return { label: "Unhealthy", color: "aqi-unhealthy", bgClass: "aqi-unhealthy-bg" };
  if (aqi <= 300) return { label: "Very Unhealthy", color: "aqi-very-unhealthy", bgClass: "aqi-very-unhealthy-bg" };
  return { label: "Hazardous", color: "aqi-hazardous", bgClass: "aqi-hazardous-bg" };
}

export function getAQIColorHex(aqi: number): string {
  if (aqi <= 50) return "#4caf50";
  if (aqi <= 100) return "#cddc39";
  if (aqi <= 150) return "#ff9800";
  if (aqi <= 200) return "#f44336";
  if (aqi <= 300) return "#9c27b0";
  return "#7e0023";
}
