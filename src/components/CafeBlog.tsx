import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import cafeImg from "@/assets/cafe.jpg";
import brewingImg from "@/assets/brewing.jpg";
import coffeeBag from "@/assets/coffee-bag.jpg";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "The Art of Latte Art: Beyond the Rosetta",
    category: "Technique",
    date: "Mar 5, 2026",
    image: cafeImg,
    excerpt: "Discover advanced pouring techniques that transform your morning coffee into a canvas.",
  },
  {
    title: "Why Water Temperature Makes or Breaks Your Brew",
    category: "Science",
    date: "Feb 28, 2026",
    image: brewingImg,
    excerpt: "A deep dive into extraction chemistry and how a few degrees change everything.",
  },
  {
    title: "Packaging That Preserves: Our New Eco-Seal Bags",
    category: "Sustainability",
    date: "Feb 20, 2026",
    image: coffeeBag,
    excerpt: "How we redesigned our packaging to keep beans fresher while reducing waste by 40%.",
  },
];

export default function CafeBlog() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
              Café Culture
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              From Our Journal
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-body font-medium text-primary hover:underline">
            View All <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden mb-6 h-64">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-body font-semibold tracking-wider uppercase backdrop-blur-sm">
                  {p.category}
                </span>
              </div>
              <p className="text-xs font-body text-muted-foreground tracking-wider uppercase mb-2">{p.date}</p>
              <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{p.excerpt}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
