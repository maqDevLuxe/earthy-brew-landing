import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import brewingImg from "@/assets/brewing.jpg";

const methods = [
  {
    name: "Pour Over",
    time: "3-4 min",
    grind: "Medium-Fine",
    ratio: "1:15",
    temp: "96°C",
    steps: ["Rinse filter & preheat", "Add 20g medium-fine grounds", "Bloom with 40ml for 30s", "Pour in slow circles to 300ml", "Let drain completely"],
  },
  {
    name: "French Press",
    time: "4 min",
    grind: "Coarse",
    ratio: "1:12",
    temp: "93°C",
    steps: ["Preheat press with hot water", "Add 30g coarse grounds", "Pour 360ml water, stir once", "Place lid and steep 4 min", "Press slowly and serve"],
  },
  {
    name: "Espresso",
    time: "25-30s",
    grind: "Fine",
    ratio: "1:2",
    temp: "92°C",
    steps: ["Dose 18g finely ground coffee", "Distribute and tamp evenly", "Lock portafilter, start pull", "Target 36g in 25-30 seconds", "Serve immediately"],
  },
  {
    name: "Gongfu Tea",
    time: "15-60s",
    grind: "Whole Leaf",
    ratio: "1:15",
    temp: "85-100°C",
    steps: ["Warm gaiwan and cups", "Add 5g tea leaves", "Rinse leaves briefly", "First steep: 15 seconds", "Increase 10s per steep"],
  },
];

export default function BrewingGuide() {
  const [active, setActive] = useState(0);
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="brewing" ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
            Master the Craft
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            The Brewing Guide
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap gap-3 mb-8">
              {methods.map((m, i) => (
                <button
                  key={m.name}
                  onClick={() => setActive(i)}
                  className={`px-5 py-2.5 rounded-full text-sm font-body font-semibold tracking-wider uppercase transition-all duration-300 ${
                    active === i
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { label: "Grind", value: methods[active].grind },
                    { label: "Ratio", value: methods[active].ratio },
                    { label: "Temp", value: methods[active].temp },
                  ].map((s) => (
                    <div key={s.label} className="p-4 rounded-xl bg-card border border-border text-center">
                      <p className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-1">{s.label}</p>
                      <p className="font-display text-lg font-bold text-primary">{s.value}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  {methods[active].steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary font-display font-bold text-sm flex items-center justify-center">
                        {i + 1}
                      </span>
                      <p className="text-foreground font-body pt-1">{step}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <p className="text-sm font-body text-muted-foreground">
                    <span className="text-primary font-semibold">Brew time:</span> {methods[active].time}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden"
          >
            <img src={brewingImg} alt="Brewing process" className="w-full h-[500px] object-cover rounded-2xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent rounded-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
