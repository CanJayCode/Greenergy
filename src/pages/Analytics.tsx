import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, ScatterChart, Scatter, CartesianGrid, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from "recharts";
import { districts, getAQIColorHex } from "@/data/districts";

const SOIL_COLORS: Record<string, string> = { Loamy: "#8BC34A", Black: "#5D4037", Clay: "#FF9800", Sandy: "#FDD835" };

export default function Analytics() {
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>(["Pune", "Mumbai", "Nagpur"]);

  const aqiData = useMemo(() =>
    [...districts].sort((a, b) => b.avgAQI - a.avgAQI).map((d) => ({
      name: d.name,
      aqi: Math.round(d.avgAQI),
      fill: getAQIColorHex(d.avgAQI),
    })),
  []);

  const avgAQI = useMemo(() => Math.round(districts.reduce((s, d) => s + d.avgAQI, 0) / districts.length), []);

  const soilData = useMemo(() => {
    const counts: Record<string, number> = {};
    districts.forEach((d) => { counts[d.soilType] = (counts[d.soilType] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, []);

  const scatterData = useMemo(() =>
    districts.map((d) => ({ x: d.fertilityScore, y: d.avgAQI, name: d.name, soil: d.soilType })),
  []);

  const radarData = useMemo(() => {
    const selected = districts.filter((d) => selectedDistricts.includes(d.name));
    const metrics = ["avgAQI", "fertilityScore", "nScore", "pScore", "kScore", "ocScore"] as const;
    const labels = ["AQI", "Fertility", "N-Score", "P-Score", "K-Score", "OC-Score"];
    return labels.map((label, i) => {
      const row: Record<string, string | number> = { metric: label };
      selected.forEach((d) => { row[d.name] = Math.round(d[metrics[i]]); });
      return row;
    });
  }, [selectedDistricts]);

  const radarColors = ["#4CAF50", "#FF9800", "#2196F3", "#E91E63", "#9C27B0"];

  const toggleDistrict = (name: string) => {
    setSelectedDistricts((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : prev.length < 5 ? [...prev, name] : prev
    );
  };

  const highestAQI = useMemo(() => districts.reduce((a, b) => (a.avgAQI > b.avgAQI ? a : b)), []);
  const lowestAQI = useMemo(() => districts.reduce((a, b) => (a.avgAQI < b.avgAQI ? a : b)), []);
  const bestFertility = useMemo(() => districts.reduce((a, b) => (a.fertilityScore > b.fertilityScore ? a : b)), []);

  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground font-body">Interactive visualizations of environmental data across Maharashtra.</p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Highest AQI", value: highestAQI.name, sub: highestAQI.avgAQI.toFixed(1) },
            { label: "Lowest AQI", value: lowestAQI.name, sub: lowestAQI.avgAQI.toFixed(1) },
            { label: "Best Fertility", value: bestFertility.name, sub: bestFertility.fertilityScore.toFixed(1) },
            { label: "Average AQI", value: avgAQI.toString(), sub: "across 21 districts" },
          ].map((s) => (
            <div key={s.label} className="p-4 rounded-xl bg-card shadow-card border border-border">
              <div className="text-xs text-muted-foreground font-body mb-1">{s.label}</div>
              <div className="text-lg font-heading font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground font-body">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* AQI Bar Chart */}
          <motion.div className="p-6 rounded-2xl bg-card shadow-card border border-border" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h3 className="font-heading text-lg font-bold text-foreground mb-4">AQI Distribution by District</h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={aqiData} margin={{ bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" tick={{ fontSize: 10 }} interval={0} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(140 15% 88%)", fontSize: 12 }} />
                <Bar dataKey="aqi" radius={[4, 4, 0, 0]}>
                  {aqiData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Soil Pie Chart */}
          <motion.div className="p-6 rounded-2xl bg-card shadow-card border border-border" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h3 className="font-heading text-lg font-bold text-foreground mb-4">Soil Type Distribution</h3>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie data={soilData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={{ stroke: "hsl(140 15% 70%)" }}>
                  {soilData.map((entry) => (
                    <Cell key={entry.name} fill={SOIL_COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Scatter Plot */}
          <motion.div className="p-6 rounded-2xl bg-card shadow-card border border-border" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h3 className="font-heading text-lg font-bold text-foreground mb-4">Fertility vs AQI Correlation</h3>
            <ResponsiveContainer width="100%" height={350}>
              <ScatterChart margin={{ bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(140 15% 88%)" />
                <XAxis dataKey="x" name="Fertility" tick={{ fontSize: 11 }} label={{ value: "Fertility Score", position: "bottom", fontSize: 11 }} />
                <YAxis dataKey="y" name="AQI" tick={{ fontSize: 11 }} label={{ value: "AQI", angle: -90, position: "insideLeft", fontSize: 11 }} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={{ borderRadius: 12, fontSize: 12 }} formatter={(value: number, name: string) => [value, name === "x" ? "Fertility" : "AQI"]} labelFormatter={() => ""} />
                <Scatter data={scatterData} fill="#4CAF50">
                  {scatterData.map((entry, i) => (
                    <Cell key={i} fill={SOIL_COLORS[entry.soil]} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Radar Chart */}
          <motion.div className="p-6 rounded-2xl bg-card shadow-card border border-border" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h3 className="font-heading text-lg font-bold text-foreground mb-2">District Comparison</h3>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {districts.map((d) => (
                <button
                  key={d.name}
                  onClick={() => toggleDistrict(d.name)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-medium font-body transition-colors ${
                    selectedDistricts.includes(d.name)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(140 15% 88%)" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis tick={{ fontSize: 9 }} />
                {selectedDistricts.map((name, i) => (
                  <Radar key={name} name={name} dataKey={name} stroke={radarColors[i]} fill={radarColors[i]} fillOpacity={0.15} />
                ))}
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
