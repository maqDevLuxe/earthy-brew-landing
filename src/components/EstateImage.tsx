import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import estateImg from "@/assets/estate.jpg";

export default function EstateImage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section ref={ref} className="relative h-[60vh] md:h-[80vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={estateImg} alt="Lush tea estate" className="w-full h-[120%] object-cover" />
        <div className="absolute inset-0 bg-background/30" />
      </motion.div>
      <div className="relative z-10 flex items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center px-6"
        >
          <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
            Our Estates
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold max-w-3xl leading-tight">
            Grown at the Edge of <span className="italic text-gradient-gold">the Clouds</span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
