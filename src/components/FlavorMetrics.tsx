import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const metrics = [
  { label: "Acidity", value: 78 },
  { label: "Body", value: 85 },
  { label: "Sweetness", value: 72 },
  { label: "Aroma", value: 92 },
  { label: "Aftertaste", value: 88 },
];

const altitudes = [
  { range: "800–1200m", character: "Rich & Bold", beans: "Robusta blends" },
  { range: "1200–1600m", character: "Balanced & Smooth", beans: "Arabica classics" },
  { range: "1600–2200m", character: "Complex & Bright", beans: "Specialty single-origin" },
];

export default function FlavorMetrics() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding bg-card bg-grain">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
            The Science of Flavor
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Altitude & Flavor Metrics
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {metrics.map((m, i) => (
              <div key={m.label}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-body font-medium tracking-wider uppercase text-foreground">
                    {m.label}
                  </span>
                  <span className="text-sm font-body text-primary font-semibold">{m.value}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isVisible ? { width: `${m.value}%` } : {}}
                    transition={{ delay: 0.3 + i * 0.1, duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--gold)))`,
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {altitudes.map((a, i) => (
              <div
                key={a.range}
                className="p-6 rounded-2xl border border-border bg-background hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="font-display text-2xl font-bold text-primary">{a.range}</span>
                </div>
                <h4 className="font-display text-lg font-semibold mb-1">{a.character}</h4>
                <p className="text-sm text-muted-foreground font-body">{a.beans}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
