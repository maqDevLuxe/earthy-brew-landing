import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Leaf, Heart, Shield, Globe } from "lucide-react";

const promises = [
  { icon: Heart, title: "Fair Wages", desc: "Every farmer partner earns 40% above market rate for their harvest." },
  { icon: Leaf, title: "Organic Certified", desc: "100% of our blends are certified organic, free from synthetic chemicals." },
  { icon: Shield, title: "Transparent Chain", desc: "Trace every bag back to the exact estate and harvest date." },
  { icon: Globe, title: "Carbon Neutral", desc: "We offset 110% of our shipping emissions through reforestation projects." },
];

export default function FairTrade() {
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
            Our Promise
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Fair Trade, Always
          </h2>
          <p className="mt-4 text-muted-foreground font-body max-w-2xl mx-auto">
            Sustainability isn't a buzzword—it's the foundation of everything we do. From soil to sip, we're committed to doing right.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {promises.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center p-8 rounded-2xl border border-border bg-background hover:border-primary/30 transition-all duration-500 group hover:-translate-y-1"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <p.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
