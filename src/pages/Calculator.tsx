import { useState } from "react";
import { motion } from "framer-motion";
import { TreePine, Leaf, IndianRupee, Wind, Droplets, Clock } from "lucide-react";
import { districts } from "@/data/districts";
import { calculateTrees, calculateImpact, calculateBudget, distributeSpecies, formatINR, formatNumber } from "@/data/calculations";

export default function CalculatorPage() {
  const [district, setDistrict] = useState("");
  const [area, setArea] = useState("");
  const [population, setPopulation] = useState("");
  const [duration, setDuration] = useState("5");
  const [result, setResult] = useState<ReturnType<typeof compute> | null>(null);

  function compute() {
    const d = districts.find((x) => x.name === district);
    if (!d || !area) return null;
    const areaN = parseFloat(area);
    const popN = population ? parseInt(population) : 0;
    const dur = parseInt(duration);
    const totalTrees = calculateTrees(areaN, popN, d.avgAQI, d.fertilityScore, d.soilType);
    const impact = calculateImpact(totalTrees);
    const budget = calculateBudget(totalTrees, dur);
    const species = distributeSpecies(totalTrees, d.soilType);
    return { district: d, totalTrees, treesPerSqkm: Math.ceil(totalTrees / areaN), treesPerCapita: popN > 0 ? (totalTrees / popN).toFixed(2) : null, impact, budget, species, duration: dur };
  }

  const handleCalculate = () => {
    const r = compute();
    setResult(r);
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Plantation Calculator</h1>
          <p className="text-muted-foreground font-body">Calculate optimal tree requirements based on real environmental data.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <motion.div
            className="lg:col-span-1 p-6 rounded-2xl bg-card shadow-card border border-border"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-heading text-lg font-bold text-foreground mb-5">Project Parameters</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1 font-body">District *</label>
                <select value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select district</option>
                  {districts.sort((a, b) => a.name.localeCompare(b.name)).map((d) => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1 font-body">Project Area (sq km) *</label>
                <input type="number" min="1" value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. 100" className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1 font-body">Population (optional)</label>
                <input type="number" min="0" value={population} onChange={(e) => setPopulation(e.target.value)} placeholder="e.g. 500000" className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1 font-body">Duration (years)</label>
                <select value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring">
                  {[1, 2, 3, 5, 7, 10].map((y) => (
                    <option key={y} value={y}>{y} year{y > 1 ? "s" : ""}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleCalculate}
                disabled={!district || !area}
                className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-accent text-accent-foreground shadow-glow hover:scale-[1.02] transition-transform disabled:opacity-40 disabled:hover:scale-100"
              >
                Calculate Requirements
              </button>
            </div>
          </motion.div>

          {/* Results */}
          <div className="lg:col-span-2">
            {!result ? (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 min-h-[300px]">
                <div className="text-center text-muted-foreground font-body">
                  <TreePine className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>Select a district and enter project area to see results</p>
                </div>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                {/* Summary cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: TreePine, label: "Total Trees", value: formatNumber(result.totalTrees) },
                    { icon: Leaf, label: "Trees/sq km", value: formatNumber(result.treesPerSqkm) },
                    { icon: IndianRupee, label: "Total Cost", value: formatINR(result.budget.totalCost) },
                    { icon: Clock, label: "Duration", value: `${result.duration} yrs` },
                  ].map((c, i) => (
                    <div key={c.label} className="p-4 rounded-xl bg-card shadow-card border border-border">
                      <c.icon className="h-5 w-5 text-green-accent mb-2" />
                      <div className="text-xl font-heading font-bold text-foreground">{c.value}</div>
                      <div className="text-xs text-muted-foreground font-body">{c.label}</div>
                    </div>
                  ))}
                </div>

                {/* Environmental Impact */}
                <div className="p-6 rounded-2xl bg-card shadow-card border border-border">
                  <h3 className="font-heading text-lg font-bold text-foreground mb-4">Environmental Impact (Annual)</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: "CO₂ Reduction", value: `${formatNumber(result.impact.annualCO2ReductionKg)} kg`, color: "text-green-accent" },
                      { label: "O₂ Production", value: `${formatNumber(result.impact.annualO2ProductionKg)} kg`, color: "text-green-lime" },
                      { label: "PM2.5 Removal", value: `${formatNumber(result.impact.pm25RemovalKg)} kg`, color: "text-green-mid" },
                      { label: "PM10 Removal", value: `${formatNumber(result.impact.pm10RemovalKg)} kg`, color: "text-green-forest" },
                    ].map((m) => (
                      <div key={m.label} className="text-center">
                        <div className={`text-lg font-heading font-bold ${m.color}`}>{m.value}</div>
                        <div className="text-xs text-muted-foreground font-body">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div className="p-6 rounded-2xl bg-card shadow-card border border-border">
                  <h3 className="font-heading text-lg font-bold text-foreground mb-4">Budget Breakdown</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Cost per tree", value: `₹${result.budget.costPerTree}` },
                      { label: "Plantation cost", value: formatINR(result.budget.totalPlantationCost) },
                      { label: "Yearly maintenance", value: formatINR(result.budget.yearlyMaintenance) },
                      { label: `Total (${result.duration}-year)`, value: formatINR(result.budget.totalCost), bold: true },
                    ].map((r) => (
                      <div key={r.label} className={`flex justify-between py-2 ${r.bold ? "border-t border-border pt-3" : ""}`}>
                        <span className={`text-sm font-body ${r.bold ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{r.label}</span>
                        <span className={`text-sm font-body ${r.bold ? "font-bold text-foreground" : "font-medium text-foreground"}`}>{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Species Recommendations */}
                <div className="p-6 rounded-2xl bg-card shadow-card border border-border">
                  <h3 className="font-heading text-lg font-bold text-foreground mb-4">Recommended Species</h3>
                  <div className="mb-3 text-xs font-semibold text-muted-foreground font-body uppercase tracking-wide">
                    Primary (70% allocation) — {result.district.soilType} soil
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 mb-5">
                    {result.species.primary.map((s) => (
                      <div key={s.name} className="p-3 rounded-xl bg-secondary/50 border border-border/50">
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <span className="font-semibold text-sm text-foreground font-body">{s.name}</span>
                            <span className="text-xs text-muted-foreground ml-2 italic">{s.scientificName}</span>
                          </div>
                          <span className="text-xs font-medium text-green-accent font-body">{formatNumber(s.quantity)}</span>
                        </div>
                        <div className="flex gap-2 flex-wrap mt-2">
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-pale text-green-forest font-body">CO₂: {s.co2AbsorptionKgYear}kg/yr</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-pale text-green-forest font-body">💧 {s.waterNeeds}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-pale text-green-forest font-body">⚡ {s.growthRate}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-pale text-green-forest font-body">{s.survivalRate}% survival</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mb-3 text-xs font-semibold text-muted-foreground font-body uppercase tracking-wide">Secondary (30% allocation)</div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {result.species.secondary.map((s) => (
                      <div key={s.name} className="p-3 rounded-xl bg-secondary/30 border border-border/30">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-semibold text-sm text-foreground font-body">{s.name}</span>
                            <span className="text-xs text-muted-foreground ml-2 italic">{s.scientificName}</span>
                          </div>
                          <span className="text-xs font-medium text-green-mid font-body">{formatNumber(s.quantity)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
