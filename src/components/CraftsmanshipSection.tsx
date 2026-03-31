import { motion } from "framer-motion";
import leatherDetail from "@/assets/leather-detail.jpg";

const CraftsmanshipSection = () => (
  <section id="craftsmanship" className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <motion.div
        className="overflow-hidden"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={leatherDetail}
          alt="Craftsmanship close-up"
          className="w-full aspect-[4/5] object-cover"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Heritage</p>
        <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground tracking-wide leading-tight">
          The Art of
          <br />
          <span className="italic">Craftsmanship</span>
        </h2>
        <div className="mt-8 space-y-5">
          <p className="font-body text-base text-muted-foreground font-light leading-relaxed">
            Each LUXURA bag is meticulously handcrafted by master artisans using time-honored techniques passed down through generations. We source only the finest Italian leather, ensuring every piece tells a story of excellence.
          </p>
          <p className="font-body text-base text-muted-foreground font-light leading-relaxed">
            From hand-stitched seams to polished gold-tone hardware, every detail is considered. Our commitment to quality means each bag undergoes over 200 individual quality checks before it reaches your hands.
          </p>
        </div>
        <div className="mt-10 flex items-center gap-8">
          <div>
            <p className="font-heading text-3xl text-foreground">200+</p>
            <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mt-1">Quality Checks</p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div>
            <p className="font-heading text-3xl text-foreground">48h</p>
            <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mt-1">Crafting Time</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CraftsmanshipSection;
