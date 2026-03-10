import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Instagram, Twitter } from "lucide-react";

export default function SubscriptionCTA() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <>
      <section ref={ref} className="section-padding bg-grain relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at center, hsl(var(--primary) / 0.3), transparent 70%)",
            }}
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-body font-medium tracking-[0.3em] uppercase text-primary mb-4">
              Ready to Begin?
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Your Next Great Cup <br />
              <span className="italic text-gradient-gold">Starts Here</span>
            </h2>
            <p className="text-lg text-muted-foreground font-body max-w-xl mx-auto mb-10">
              Join thousands of discerning coffee and tea lovers. Subscribe today and receive your first curated box within 48 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#subscribe"
                className="px-10 py-4 bg-primary text-primary-foreground font-body font-semibold tracking-wider uppercase text-sm rounded-full hover:brightness-110 transition-all duration-300 hover:scale-105"
              >
                Start Your Subscription
              </a>
              <a
                href="#blends"
                className="px-10 py-4 border border-foreground/20 text-foreground font-body font-medium tracking-wider uppercase text-sm rounded-full hover:border-primary hover:text-primary transition-all duration-300"
              >
                Browse Blends
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-card border-t border-border py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-display text-2xl font-bold mb-4">
                Artisan<span className="text-primary">.</span>
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                Ethically sourced, expertly roasted. Premium coffee and tea delivered to your door.
              </p>
            </div>
            {[
              { title: "Shop", links: ["All Blends", "Coffee", "Tea", "Gift Sets"] },
              { title: "Company", links: ["Our Story", "Sourcing", "Sustainability", "Careers"] },
              { title: "Support", links: ["FAQ", "Shipping", "Returns", "Contact"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-body font-semibold text-sm tracking-wider uppercase text-foreground mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-muted-foreground font-body hover:text-primary transition-colors duration-300">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground font-body">
              © 2026 Artisan Coffee & Tea Blends. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
