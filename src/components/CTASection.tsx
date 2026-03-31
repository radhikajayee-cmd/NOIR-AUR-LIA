import { motion } from "framer-motion";

const CTASection = () => (
  <section className="py-32 md:py-40 px-6 bg-foreground text-center">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Discover</p>
      <h2 className="font-heading text-4xl md:text-6xl font-light text-primary-foreground tracking-wider italic">
        Designed for Elegance
      </h2>
      <a
        href="#collection"
        className="inline-block mt-10 px-12 py-4 border border-gold/60 text-gold font-body text-sm tracking-[0.2em] uppercase hover:bg-gold/10 transition-all duration-300"
      >
        Shop the Collection
      </a>
    </motion.div>
  </section>
);

export default CTASection;
