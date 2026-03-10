import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import coffeeBag from "@/assets/coffee-bag.jpg";

const blends = [
  { name: "Midnight Espresso", type: "Coffee", roast: "Dark", notes: "Dark Chocolate, Cherry, Walnut", price: "$24" },
  { name: "Golden Sunrise", type: "Coffee", roast: "Medium", notes: "Honey, Citrus, Brown Sugar", price: "$22" },
  { name: "Emperor's Oolong", type: "Tea", roast: "Light", notes: "Peach, Orchid, Cream", price: "$28" },
  { name: "Highland Mist", type: "Tea", roast: "Delicate", notes: "Muscatel, Jasmine, Bergamot", price: "$26" },
  { name: "Volcanic Reserve", type: "Coffee", roast: "Medium-Dark", notes: "Molasses, Fig, Tobacco", price: "$30" },
  { name: "Jade Dragon", type: "Tea", roast: "Green", notes: "Chestnut, Grass, Umami", price: "$32" },
];

export default function BlendProfiles() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="blends" ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
            Our Collection
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Roast & Blend Profiles
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blends.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={coffeeBag}
                  alt={b.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-body font-semibold tracking-wider uppercase bg-primary/20 text-primary backdrop-blur-sm">
                  {b.type}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-xl font-semibold">{b.name}</h3>
                  <span className="font-display text-lg text-primary font-bold">{b.price}</span>
                </div>
                <p className="text-xs font-body font-medium tracking-wider uppercase text-muted-foreground mb-3">
                  {b.roast} Roast
                </p>
                <p className="text-sm text-crema font-body">{b.notes}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
