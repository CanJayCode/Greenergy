import { type SoilType, getSpeciesForSoilType, type TreeSpecies } from "./treeSpecies";

export function getAQIWeight(aqi: number): number {
  if (aqi <= 50) return 1.0;
  if (aqi <= 100) return 1.5;
  if (aqi <= 150) return 2.0;
  if (aqi <= 200) return 2.5;
  if (aqi <= 300) return 3.0;
  return 4.0;
}

export function getSoilMultiplier(fertilityScore: number, soilType: SoilType): number {
  let base: number;
  if (fertilityScore >= 70) base = 0.7 + (100 - fertilityScore) * 0.002;
  else if (fertilityScore >= 40) base = 0.9 + (70 - fertilityScore) * 0.01;
  else base = 1.2 + (40 - fertilityScore) * 0.0075;

  const adj: Record<string, number> = { Loamy: -0.1, Black: 0, Clay: 0.1, Sandy: 0.2 };
  return base + (adj[soilType] ?? 0);
}

export function calculateTrees(areaSqkm: number, population: number, aqi: number, fertilityScore: number, soilType: SoilType) {
  const base = 1000;
  const popFactor = 0.0002;
  const w = getAQIWeight(aqi);
  const sm = getSoilMultiplier(fertilityScore, soilType);
  const areaTrees = areaSqkm * base * w * sm;
  const popTrees = population * popFactor * w;
  return Math.ceil(areaTrees + popTrees);
}

export function calculateImpact(totalTrees: number) {
  return {
    annualCO2ReductionKg: totalTrees * 21,
    annualO2ProductionKg: totalTrees * 15,
    pm25RemovalKg: Math.round(totalTrees * 0.015),
    pm10RemovalKg: Math.round(totalTrees * 0.03),
  };
}

export function calculateBudget(totalTrees: number, durationYears: number) {
  const costPerTree = 50;
  const plantationCost = totalTrees * costPerTree;
  const yearlyMaintenance = plantationCost * 0.1;
  return {
    costPerTree,
    totalPlantationCost: plantationCost,
    yearlyMaintenance,
    totalCost: plantationCost + yearlyMaintenance * durationYears,
  };
}

export interface SpeciesRecommendation extends TreeSpecies {
  quantity: number;
}

export function distributeSpecies(totalTrees: number, soilType: SoilType): { primary: SpeciesRecommendation[]; secondary: SpeciesRecommendation[] } {
  const db = getSpeciesForSoilType(soilType);
  const primaryCount = Math.floor(totalTrees * 0.7);
  const secondaryCount = totalTrees - primaryCount;
  const pPer = Math.floor(primaryCount / db.primary.length);
  const sPer = Math.floor(secondaryCount / db.secondary.length);
  return {
    primary: db.primary.map((s) => ({ ...s, quantity: pPer })),
    secondary: db.secondary.map((s) => ({ ...s, quantity: sPer })),
  };
}

export function formatINR(n: number): string {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n}`;
}

export function formatNumber(n: number): string {
  return n.toLocaleString("en-IN");
}
