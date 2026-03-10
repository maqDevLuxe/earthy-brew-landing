import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Explorer",
    price: "$29",
    period: "/month",
    description: "Perfect for the curious palate",
    features: ["2 unique blends monthly", "Tasting notes card", "Free standard shipping", "Access to blog content"],
    featured: false,
  },
  {
    name: "Connoisseur",
    price: "$49",
    period: "/month",
    description: "For the dedicated enthusiast",
    features: ["4 premium blends monthly", "Origin story booklet", "Priority express shipping", "Exclusive brewing guides", "Early access to new roasts"],
    featured: true,
  },
  {
    name: "Estate",
    price: "$89",
    period: "/month",
    description: "The ultimate artisan experience",
    features: ["6 rare reserve blends", "Ceramic tasting set", "Same-day roast shipping", "Private cupping sessions", "Annual estate visit invite", "Custom blend creation"],
    featured: false,
  },
];

export default function SubscriptionPlans() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="subscribe" ref={ref} className="section-padding bg-card bg-grain">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
            Subscribe & Savor
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Choose Your Journey
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`relative p-8 rounded-2xl border transition-all duration-500 hover:-translate-y-1 ${
                p.featured
                  ? "bg-primary/5 border-primary/40 shadow-[0_0_60px_-15px_hsl(var(--primary)/0.3)]"
                  : "bg-background border-border hover:border-primary/20"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-body font-bold tracking-wider uppercase rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-2xl font-bold mb-2">{p.name}</h3>
              <p className="text-sm text-muted-foreground font-body mb-6">{p.description}</p>
              <div className="mb-8">
                <span className="font-display text-4xl font-bold text-primary">{p.price}</span>
                <span className="text-muted-foreground font-body">{p.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm font-body text-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-full text-sm font-body font-semibold tracking-wider uppercase transition-all duration-300 ${
                  p.featured
                    ? "bg-primary text-primary-foreground hover:brightness-110"
                    : "border border-foreground/20 text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                Start Subscription
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
