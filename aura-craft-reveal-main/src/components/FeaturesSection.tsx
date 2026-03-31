import { motion } from "framer-motion";
import { Gem, Hand, Clock } from "lucide-react";

const features = [
  { icon: Gem, title: "Premium Leather", desc: "Sourced from the finest Italian tanneries, our leather ages beautifully over time." },
  { icon: Hand, title: "Handcrafted Design", desc: "Each bag is meticulously assembled by skilled artisans with decades of experience." },
  { icon: Clock, title: "Timeless Style", desc: "Designs that transcend trends, crafted to be treasured for generations." },
];

const FeaturesSection = () => (
  <section className="py-24 md:py-32 px-6 lg:px-12 bg-card">
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          className="text-center group"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.15 }}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 border border-border rounded-full mb-6 group-hover:border-gold transition-colors duration-500">
            <f.icon size={22} className="text-muted-foreground group-hover:text-gold transition-colors duration-500" strokeWidth={1.5} />
          </div>
          <h3 className="font-heading text-2xl font-medium text-foreground tracking-wide">{f.title}</h3>
          <p className="font-body text-sm text-muted-foreground font-light leading-relaxed mt-3 max-w-xs mx-auto">
            {f.desc}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default FeaturesSection;
