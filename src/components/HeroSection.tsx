import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/hero-coffee.jpg";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={heroImg} alt="Artisan coffee beans" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-sm md:text-base font-body font-medium tracking-[0.3em] uppercase text-primary mb-6"
        >
          Roasted with Intent · Brewed with Soul
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight max-w-4xl"
        >
          Where Every Cup{" "}
          <span className="text-gradient-gold italic">Tells a Story</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 text-lg md:text-xl text-muted-foreground font-body font-light max-w-2xl leading-relaxed"
        >
          Single-origin coffees and rare tea blends, ethically sourced from the world's finest estates and delivered fresh to your door.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#subscribe"
            className="px-8 py-4 bg-primary text-primary-foreground font-body font-semibold tracking-wider uppercase text-sm rounded-full hover:brightness-110 transition-all duration-300 hover:scale-105"
          >
            Explore Blends
          </a>
          <a
            href="#story"
            className="px-8 py-4 border border-foreground/20 text-foreground font-body font-medium tracking-wider uppercase text-sm rounded-full hover:border-primary hover:text-primary transition-all duration-300"
          >
            Our Story
          </a>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-12"
        >
          <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
