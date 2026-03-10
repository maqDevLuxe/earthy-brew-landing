import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin } from "lucide-react";

const origins = [
  { country: "Ethiopia", region: "Yirgacheffe", flavor: "Floral & Citrus", altitude: "1,800m" },
  { country: "Colombia", region: "Huila", flavor: "Chocolate & Caramel", altitude: "1,650m" },
  { country: "Japan", region: "Uji, Kyoto", flavor: "Umami & Sweet", altitude: "350m" },
  { country: "India", region: "Darjeeling", flavor: "Muscatel & Honey", altitude: "2,100m" },
  { country: "Guatemala", region: "Antigua", flavor: "Smoky & Spiced", altitude: "1,500m" },
  { country: "Sri Lanka", region: "Nuwara Eliya", flavor: "Bright & Delicate", altitude: "1,900m" },
];

export default function GlobalSourcing() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="origins" ref={ref} className="section-padding bg-grain">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
            Global Sourcing Partners
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            From Estate to Cup
          </h2>
          <p className="mt-4 text-muted-foreground font-body max-w-2xl mx-auto">
            We partner directly with farmers across six continents, ensuring every leaf and bean meets our exacting standards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {origins.map((o, i) => (
            <motion.div
              key={o.country}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{o.country}</h3>
                  <p className="text-sm text-muted-foreground font-body">{o.region}</p>
                </div>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-crema">{o.flavor}</span>
                <span className="text-muted-foreground">{o.altitude}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
