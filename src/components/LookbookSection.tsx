import { motion } from "framer-motion";
import lookbook1 from "@/assets/lookbook-1.jpg";
import lookbook2 from "@/assets/lookbook-2.jpg";
import lookbook3 from "@/assets/lookbook-3.jpg";

const images = [
  { src: lookbook1, alt: "Street style", span: "md:col-span-2 md:row-span-2" },
  { src: lookbook2, alt: "Interior styling", span: "" },
  { src: lookbook3, alt: "Editorial fashion", span: "" },
];

const LookbookSection = () => (
  <section id="gallery" className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Lookbook</p>
      <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground tracking-wide italic">
        In Every Moment
      </h2>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4">
      {images.map((img, i) => (
        <motion.div
          key={i}
          className={`overflow-hidden ${img.span}`}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.15 }}
        >
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </motion.div>
      ))}
    </div>
  </section>
);

export default LookbookSection;
