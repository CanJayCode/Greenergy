export interface TreeSpecies {
  name: string;
  scientificName: string;
  benefits: string[];
  co2AbsorptionKgYear: number;
  waterNeeds: "Low" | "Medium" | "High";
  growthRate: "Slow" | "Medium" | "Fast";
  survivalRate: number;
}

export type SoilType = "Loamy" | "Black" | "Clay" | "Sandy";

const speciesDB: Record<SoilType, { primary: TreeSpecies[]; secondary: TreeSpecies[] }> = {
  Loamy: {
    primary: [
      { name: "Neem", scientificName: "Azadirachta indica", benefits: ["Air purification", "Medicinal", "Pest control"], co2AbsorptionKgYear: 21, waterNeeds: "Medium", growthRate: "Fast", survivalRate: 85 },
      { name: "Peepal", scientificName: "Ficus religiosa", benefits: ["24-hr O₂ production", "Air purification", "Shade"], co2AbsorptionKgYear: 25, waterNeeds: "Medium", growthRate: "Medium", survivalRate: 90 },
      { name: "Banyan", scientificName: "Ficus benghalensis", benefits: ["Massive canopy", "Soil conservation", "Habitat"], co2AbsorptionKgYear: 28, waterNeeds: "Medium", growthRate: "Slow", survivalRate: 88 },
      { name: "Teak", scientificName: "Tectona grandis", benefits: ["Timber", "Soil improvement", "Carbon storage"], co2AbsorptionKgYear: 18, waterNeeds: "Medium", growthRate: "Medium", survivalRate: 82 },
      { name: "Sal", scientificName: "Shorea robusta", benefits: ["Timber", "Biodiversity", "Soil binding"], co2AbsorptionKgYear: 20, waterNeeds: "High", growthRate: "Slow", survivalRate: 80 },
    ],
    secondary: [
      { name: "Mango", scientificName: "Mangifera indica", benefits: ["Fruit", "Shade", "Carbon sink"], co2AbsorptionKgYear: 16, waterNeeds: "Medium", growthRate: "Medium", survivalRate: 85 },
      { name: "Gulmohar", scientificName: "Delonix regia", benefits: ["Ornamental", "Shade", "Nitrogen fixing"], co2AbsorptionKgYear: 14, waterNeeds: "Low", growthRate: "Fast", survivalRate: 88 },
      { name: "Jamun", scientificName: "Syzygium cumini", benefits: ["Fruit", "Air purification", "Medicinal"], co2AbsorptionKgYear: 15, waterNeeds: "Medium", growthRate: "Medium", survivalRate: 83 },
    ],
  },
  Black: {
    primary: [
      { name: "Neem", scientificName: "Azadirachta indica", benefits: ["Air purification", "Medicinal", "Pest control"], co2AbsorptionKgYear: 21, waterNeeds: "Medium", growthRate: "Fast", survivalRate: 85 },
      { name: "Gulmohar", scientificName: "Delonix regia", benefits: ["Ornamental", "Shade", "Nitrogen fixing"], co2AbsorptionKgYear: 14, waterNeeds: "Low", growthRate: "Fast", survivalRate: 88 },
      { name: "Amla", scientificName: "Phyllanthus emblica", benefits: ["Medicinal", "Fruit", "Soil restoration"], co2AbsorptionKgYear: 12, waterNeeds: "Low", growthRate: "Medium", survivalRate: 82 },
      { name: "Jamun", scientificName: "Syzygium cumini", benefits: ["Fruit", "Air purification", "Medicinal"], co2AbsorptionKgYear: 15, waterNeeds: "Medium", growthRate: "Medium", survivalRate: 83 },
      { name: "Arjun", scientificName: "Terminalia arjuna", benefits: ["Riverbank stabilization", "Medicinal", "Timber"], co2AbsorptionKgYear: 19, waterNeeds: "High", growthRate: "Medium", survivalRate: 80 },
    ],
    secondary: [
      { name: "Guava", scientificName: "Psidium guajava", benefits: ["Fruit", "Fast growth", "Low maintenance"], co2AbsorptionKgYear: 10, waterNeeds: "Low", growthRate: "Fast", survivalRate: 90 },
      { name: "Sapota", scientificName: "Manilkara zapota", benefits: ["Fruit", "Evergreen canopy", "Carbon sink"], co2AbsorptionKgYear: 13, waterNeeds: "Medium", growthRate: "Slow", survivalRate: 78 },
    ],
  },
  Clay: {
    primary: [
      { name: "Babul", scientificName: "Vachellia nilotica", benefits: ["Soil binding", "Nitrogen fixing", "Drought resistant"], co2AbsorptionKgYear: 16, waterNeeds: "Low", growthRate: "Fast", survivalRate: 90 },
      { name: "Arjun", scientificName: "Terminalia arjuna", benefits: ["Riverbank stabilization", "Medicinal", "Timber"], co2AbsorptionKgYear: 19, waterNeeds: "High", growthRate: "Medium", survivalRate: 80 },
      { name: "Karanj", scientificName: "Millettia pinnata", benefits: ["Biofuel", "Soil improvement", "Shade"], co2AbsorptionKgYear: 17, waterNeeds: "Medium", growthRate: "Medium", survivalRate: 85 },
      { name: "Sisham", scientificName: "Dalbergia sissoo", benefits: ["Timber", "Nitrogen fixing", "Erosion control"], co2AbsorptionKgYear: 22, waterNeeds: "Medium", growthRate: "Fast", survivalRate: 82 },
    ],
    secondary: [
      { name: "Bamboo", scientificName: "Bambusoideae", benefits: ["Fast carbon capture", "Erosion control", "Versatile use"], co2AbsorptionKgYear: 35, waterNeeds: "High", growthRate: "Fast", survivalRate: 88 },
      { name: "Teak", scientificName: "Tectona grandis", benefits: ["Timber", "Soil improvement", "Carbon storage"], co2AbsorptionKgYear: 18, waterNeeds: "Medium", growthRate: "Medium", survivalRate: 82 },
    ],
  },
  Sandy: {
    primary: [
      { name: "Khejri", scientificName: "Prosopis cineraria", benefits: ["Desert restoration", "Nitrogen fixing", "Fodder"], co2AbsorptionKgYear: 11, waterNeeds: "Low", growthRate: "Slow", survivalRate: 88 },
      { name: "Acacia", scientificName: "Acacia auriculiformis", benefits: ["Soil stabilization", "Nitrogen fixing", "Fast growth"], co2AbsorptionKgYear: 15, waterNeeds: "Low", growthRate: "Fast", survivalRate: 90 },
      { name: "Date Palm", scientificName: "Phoenix dactylifera", benefits: ["Fruit", "Windbreak", "Sand stabilization"], co2AbsorptionKgYear: 8, waterNeeds: "Low", growthRate: "Slow", survivalRate: 85 },
      { name: "Casuarina", scientificName: "Casuarina equisetifolia", benefits: ["Windbreak", "Coastal protection", "Nitrogen fixing"], co2AbsorptionKgYear: 20, waterNeeds: "Low", growthRate: "Fast", survivalRate: 87 },
    ],
    secondary: [
      { name: "Drumstick", scientificName: "Moringa oleifera", benefits: ["Nutritional", "Fast growth", "Medicinal"], co2AbsorptionKgYear: 9, waterNeeds: "Low", growthRate: "Fast", survivalRate: 92 },
      { name: "Neem", scientificName: "Azadirachta indica", benefits: ["Air purification", "Medicinal", "Pest control"], co2AbsorptionKgYear: 21, waterNeeds: "Medium", growthRate: "Fast", survivalRate: 85 },
    ],
  },
};

export function getSpeciesForSoilType(soilType: SoilType) {
  return speciesDB[soilType] || speciesDB.Loamy;
}

export default speciesDB;
