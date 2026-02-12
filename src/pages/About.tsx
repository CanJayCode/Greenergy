import { motion } from "framer-motion";
import { TreePine, Database, Beaker, HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "Where does the AQI data come from?", a: "Our AQI data is sourced from government air quality monitoring stations across Maharashtra, providing real-time and historical pollution measurements for each district." },
  { q: "How are tree requirements calculated?", a: "We use a multi-factor algorithm that considers AQI levels, soil composition (NPK scores, organic carbon, pH), soil type, project area, and population density to determine optimal tree counts." },
  { q: "What determines species recommendations?", a: "Species are matched based on soil type compatibility, survival rates, growth speed, CO₂ absorption capacity, and water requirements specific to each district's conditions." },
  { q: "How accurate are the budget estimates?", a: "Budget estimates use ₹50/tree as a baseline cost (including saplings, labor, and initial setup), with 10% annual maintenance. Actual costs may vary by region and scale." },
  { q: "Can I use this for areas outside Maharashtra?", a: "Currently, Greenergy is focused on 21 Maharashtra districts with verified data. We're working to expand coverage to other Indian states." },
];

function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button onClick={() => setOpen(!open)} className="w-full flex justify-between items-center py-4 text-left">
        <span className="font-semibold text-sm text-foreground font-body">{q}</span>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="pb-4 text-sm text-muted-foreground font-body leading-relaxed">{a}</p>}
    </div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">About Greenergy</h1>
          <p className="text-muted-foreground font-body text-lg leading-relaxed">
            Greenergy brings scientific precision, automation, and transparency to tree-plantation planning — enabling smarter decisions for a cleaner, healthier Maharashtra.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.section className="mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="p-8 rounded-2xl bg-hero text-primary-foreground">
            <h2 className="font-heading text-2xl font-bold mb-3">Our Mission</h2>
            <p className="text-primary-foreground/80 font-body leading-relaxed">
              To combat air pollution across Maharashtra through data-driven tree plantation planning. By combining real AQI measurements with soil science, we help governments, NGOs, and environmental planners make informed decisions that maximize ecological impact per rupee invested.
            </p>
          </div>
        </motion.section>

        {/* Methodology */}
        <motion.section className="mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Methodology</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Database, title: "Data Collection", desc: "We aggregate AQI data from government monitoring stations and soil composition data from Maharashtra's agricultural department surveys." },
              { icon: Beaker, title: "Analysis Engine", desc: "Our algorithm weighs AQI severity, soil fertility, NPK levels, organic carbon, and soil type to compute precise tree requirements." },
              { icon: TreePine, title: "Species Matching", desc: "Each district's soil type maps to a curated database of 50+ tree species, ranked by CO₂ absorption, survival rate, and growth speed." },
            ].map((m) => (
              <div key={m.title} className="p-5 rounded-xl bg-card shadow-card border border-border">
                <m.icon className="h-6 w-6 text-green-accent mb-3" />
                <h3 className="font-heading font-bold text-foreground mb-2">{m.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Data Sources */}
        <motion.section className="mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Data Sources</h2>
          <ul className="space-y-2 text-sm text-muted-foreground font-body">
            <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-accent flex-shrink-0" /> Government Air Quality Monitoring Network (CPCB/MPCB)</li>
            <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-accent flex-shrink-0" /> Maharashtra Agricultural Department — Soil Health Card Data</li>
            <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-accent flex-shrink-0" /> Indian Meteorological Department — Humidity & Climate Data</li>
            <li className="flex items-start gap-2"><span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-accent flex-shrink-0" /> Forest Research Institute — Tree Species Database</li>
          </ul>
        </motion.section>

        {/* FAQ */}
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
            <HelpCircle className="inline h-6 w-6 mr-2 text-green-accent" />
            Frequently Asked Questions
          </h2>
          <div className="rounded-2xl bg-card shadow-card border border-border p-6">
            {faqs.map((f) => <FAQ key={f.q} {...f} />)}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
