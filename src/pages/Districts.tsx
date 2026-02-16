import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ArrowUpDown, Filter } from "lucide-react";
import { districts, getAQICategory, getAQIColorHex } from "@/data/districts";

type SortKey = "name" | "avgAQI" | "fertilityScore";

export default function Districts() {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortAsc, setSortAsc] = useState(true);
  const [soilFilter, setSoilFilter] = useState("");
  const [aqiFilter, setAqiFilter] = useState("");

  const filtered = useMemo(() => {
    let d = [...districts];
    if (search) d = d.filter((x) => x.name.toLowerCase().includes(search.toLowerCase()));
    if (soilFilter) d = d.filter((x) => x.soilType === soilFilter);
    if (aqiFilter) {
      d = d.filter((x) => {
        const cat = getAQICategory(x.avgAQI).label;
        return cat === aqiFilter;
      });
    }
    d.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === "string") return sortAsc ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
      return sortAsc ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });
    return d;
  }, [search, sortKey, sortAsc, soilFilter, aqiFilter]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">District Explorer</h1>
          <p className="text-muted-foreground font-body">Explore AQI and soil data across 21 Maharashtra districts.</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search districts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <select value={soilFilter} onChange={(e) => setSoilFilter(e.target.value)} className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm font-body">
            <option value="">All Soil Types</option>
            <option value="Loamy">Loamy</option>
            <option value="Black">Black</option>
            <option value="Clay">Clay</option>
            <option value="Sandy">Sandy</option>
          </select>
          <select value={aqiFilter} onChange={(e) => setAqiFilter(e.target.value)} className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm font-body">
            <option value="">All AQI Levels</option>
            <option value="Good">Good</option>
            <option value="Moderate">Moderate</option>
            <option value="Unhealthy for Sensitive">Unhealthy for Sensitive</option>
            <option value="Unhealthy">Unhealthy</option>
          </select>
        </div>

        {/* Table */}
        <motion.div
          className="rounded-2xl border border-border overflow-hidden shadow-card bg-card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="bg-secondary/50 border-b border-border">
                  {[
                    { key: "name" as SortKey, label: "District" },
                    { key: "avgAQI" as SortKey, label: "Avg AQI" },
                    { key: "fertilityScore" as SortKey, label: "Fertility" },
                  ].map((col) => (
                    <th
                      key={col.key}
                      className="px-4 py-3 text-left font-semibold text-foreground cursor-pointer hover:bg-secondary/80 transition-colors"
                      onClick={() => toggleSort(col.key)}
                    >
                      <span className="inline-flex items-center gap-1">
                        {col.label} <ArrowUpDown className="h-3 w-3 text-muted-foreground" />
                      </span>
                    </th>
                  ))}
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Soil Type</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">AQI Category</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground hidden md:table-cell">N / P / K</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground hidden lg:table-cell">pH</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d, i) => {
                  const cat = getAQICategory(d.avgAQI);
                  return (
                    <tr key={d.name} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3 font-semibold text-foreground">{d.name}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getAQIColorHex(d.avgAQI) }} />
                          <span className="font-medium">{d.avgAQI.toFixed(1)}</span>
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                            <div className="h-full rounded-full bg-green-accent" style={{ width: `${d.fertilityScore}%` }} />
                          </div>
                          <span className="text-xs text-muted-foreground">{d.fertilityScore.toFixed(1)}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-md bg-secondary text-xs font-medium text-secondary-foreground">
                          {d.soilType}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-medium ${cat.color}`}>{cat.label}</span>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell text-xs text-muted-foreground">
                        {d.nScore.toFixed(0)} / {d.pScore.toFixed(0)} / {d.kScore.toFixed(0)}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell text-xs text-muted-foreground">{d.phDominant}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground font-body">No districts found matching your filters.</div>
          )}
        </motion.div>
        <p className="text-xs text-muted-foreground mt-3 font-body">{filtered.length} of {districts.length} districts shown</p>
      </div>
    </div>
  );
}
