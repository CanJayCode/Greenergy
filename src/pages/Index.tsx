import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TreePine, BarChart3, Calculator, Leaf, ArrowRight, Wind, Droplets, Sun } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import heroBg from "@/assets/hero-bg.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const stats = [
  { label: "Districts Analyzed", value: 21, suffix: "" },
  { label: "Avg AQI", value: 98, suffix: "" },
  { label: "Tree Species", value: 50, suffix: "+" },
  { label: "Data Points", value: 15, suffix: "K+" },
];

const features = [
  { icon: Wind, title: "AQI Analysis", desc: "Real-time air quality monitoring across 21 Maharashtra districts with pollution trend tracking." },
  { icon: Droplets, title: "Soil Intelligence", desc: "Detailed soil composition analysis including NPK scores, fertility levels, and pH data." },
  { icon: TreePine, title: "Species Matching", desc: "AI-driven tree species recommendations optimized for each district's unique soil and climate." },
  { icon: Calculator, title: "Budget Planner", desc: "Accurate cost estimation for plantation and multi-year maintenance projects." },
  { icon: BarChart3, title: "Visual Analytics", desc: "Interactive charts comparing districts, soil types, and environmental impact metrics." },
  { icon: Sun, title: "Impact Projections", desc: "Calculate CO₂ reduction, O₂ production, and particulate matter removal for any plan." },
];

const steps = [
  { num: "01", title: "Select District", desc: "Choose from 21 Maharashtra districts with pre-loaded environmental data." },
  { num: "02", title: "Configure Parameters", desc: "Set project area, population, and duration for precise calculations." },
  { num: "03", title: "Get Recommendations", desc: "Receive tree counts, species lists, budgets, and impact estimates instantly." },
];

export default function Index() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-hero opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase glass-dark text-green-lime mb-6">
              <Leaf className="h-3.5 w-3.5" /> Data-Driven Environmental Planning
            </span>
          </motion.div>

          <motion.h1
            className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            Plant Smarter.
            <br />
            <span className="text-gradient-green">Breathe Cleaner.</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-10 font-body"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            Greenergy uses real AQI measurements and soil data to calculate precise, district-specific tree plantation recommendations for Maharashtra.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <Link
              to="/calculator"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm bg-gradient-accent text-accent-foreground shadow-glow hover:scale-105 transition-transform"
            >
              Start Calculating <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/districts"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm glass-dark text-primary-foreground/90 hover:scale-105 transition-transform"
            >
              Explore Districts
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="text-center p-6 rounded-2xl bg-card shadow-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm text-muted-foreground mt-1 font-body">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Precision Environmental Planning
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto font-body">
              Every recommendation is backed by real data — from government AQI monitors to agricultural soil surveys.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="p-6 rounded-2xl bg-card shadow-card hover:shadow-elevated transition-shadow group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="w-11 h-11 rounded-xl bg-green-pale flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow">
                  <f.icon className="h-5 w-5 text-green-forest" />
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-body">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">How It Works</h2>
            <p className="text-muted-foreground max-w-lg mx-auto font-body">Three simple steps to create a data-backed plantation plan.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                className="relative text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="text-6xl font-heading font-bold text-green-pale mb-4">{s.num}</div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero text-center">
        <div className="max-w-3xl mx-auto px-4">
          <motion.h2
            className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Ready to Plan Smarter Plantations?
          </motion.h2>
          <p className="text-primary-foreground/70 mb-8 font-body">
            Start with real data. Get precise recommendations. Make a lasting environmental impact.
          </p>
          <Link
            to="/calculator"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm bg-gradient-accent text-accent-foreground shadow-glow hover:scale-105 transition-transform"
          >
            Open Calculator <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
