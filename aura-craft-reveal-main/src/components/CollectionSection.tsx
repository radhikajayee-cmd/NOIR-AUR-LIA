import { motion } from "framer-motion";
import bagBlack from "@/assets/bag-black.jpg";
import bagTan from "@/assets/bag-tan.jpg";
import bagBurgundy from "@/assets/bag-burgundy.jpg";
import bagIvory from "@/assets/bag-ivory.jpg";

const products = [
  { name: "The Noir Tote", desc: "Timeless black leather elegance", price: "$2,450", image: bagBlack },
  { name: "The Sienna", desc: "Warm tan, refined silhouette", price: "$1,980", image: bagTan },
  { name: "The Bordeaux", desc: "Deep burgundy with gold chain", price: "$2,150", image: bagBurgundy },
  { name: "The Ivory Envelope", desc: "Pure white with gold clasp", price: "$1,750", image: bagIvory },
];

const CollectionSection = () => (
  <section id="collection" className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Featured</p>
      <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground tracking-wide">
        The Collection
      </h2>
    </motion.div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {products.map((p, i) => (
        <motion.div
          key={p.name}
          className="group cursor-pointer"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.15 }}
        >
          <div className="overflow-hidden bg-card mb-5">
            <img
              src={p.image}
              alt={p.name}
              className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <h3 className="font-heading text-xl font-medium text-foreground tracking-wide">{p.name}</h3>
          <p className="font-body text-sm text-muted-foreground mt-1 font-light">{p.desc}</p>
          <p className="font-body text-sm text-foreground mt-2 tracking-wider">{p.price}</p>
          <button className="mt-4 font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-gold transition-colors duration-300 border-b border-muted-foreground/30 hover:border-gold pb-0.5">
            View Details
          </button>
        </motion.div>
      ))}
    </div>
  </section>
);

export default CollectionSection;
