import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import roasterImg from "@/assets/roaster.jpg";

export default function RoasterStory() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="story" ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src={roasterImg}
              alt="Master Roaster"
              className="w-full h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center">
            <span className="font-display text-3xl font-bold text-primary">25</span>
            <span className="text-xs font-body text-muted-foreground tracking-wider uppercase">Years</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
            The Roaster's Story
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            A Legacy Steeped in <span className="italic text-gradient-gold">Tradition</span>
          </h2>
          <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
            <p>
              In 1998, master roaster Elías Montenegro left his corporate life to pursue a singular obsession: 
              the perfect cup. What began in a converted garage in Portland has grown into a movement—one 
              that honors the craft of artisan roasting while pushing the boundaries of flavor.
            </p>
            <p>
              Every batch is roasted in small quantities on our vintage Probat drum roaster, hand-monitored 
              through every crack and color change. We believe that exceptional coffee and tea should be 
              accessible—but never compromised.
            </p>
            <p>
              Today, Artisan works with over 40 farming partners across 12 countries, investing in 
              sustainable practices and fair wages. Because the best cup starts with the best people.
            </p>
          </div>
          <div className="mt-8 flex gap-8">
            {[
              { num: "40+", label: "Farm Partners" },
              { num: "12", label: "Countries" },
              { num: "100%", label: "Fair Trade" },
            ].map((s) => (
              <div key={s.label}>
                <span className="font-display text-2xl font-bold text-primary">{s.num}</span>
                <p className="text-xs font-body text-muted-foreground tracking-wider uppercase mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
