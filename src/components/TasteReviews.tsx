import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Amara K.",
    location: "Brooklyn, NY",
    blend: "Midnight Espresso",
    text: "The depth of flavor is unreal. It's like tasting the terroir itself—rich, complex, and hauntingly smooth. Nothing else compares.",
    rating: 5,
  },
  {
    name: "Liam T.",
    location: "Melbourne, AU",
    blend: "Emperor's Oolong",
    text: "I've been a tea purist for decades. This oolong converted me into a subscriber on the first sip. Extraordinary quality.",
    rating: 5,
  },
  {
    name: "Sofia R.",
    location: "Barcelona, ES",
    blend: "Golden Sunrise",
    text: "Every morning feels like a ritual now. The honey notes are so nuanced—it's like poetry in a cup. Incredible craftsmanship.",
    rating: 5,
  },
];

export default function TasteReviews() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
            What They're Saying
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Customer Taste Reviews
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="p-8 rounded-2xl bg-card border border-border hover:border-primary/20 transition-all duration-500"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground font-body leading-relaxed mb-6 italic">"{r.text}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-display font-semibold text-foreground">{r.name}</p>
                <p className="text-xs text-muted-foreground font-body">{r.location} · {r.blend}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
