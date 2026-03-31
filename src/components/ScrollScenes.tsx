import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroBag from "@/assets/hero-bag.jpg";
import leatherDetail from "@/assets/leather-detail.jpg";
import craftDetail from "@/assets/craft-detail.jpg";

const scenes = [
  {
    image: heroBag,
    title: "Timeless Luxury",
    subtitle: "Crafted for elegance and modern sophistication.",
    alt: "Full luxury handbag",
  },
  {
    image: heroBag,
    title: "Designed for Perfection",
    subtitle: "",
    alt: "Handbag rotation view",
    rotate: true,
  },
  {
    image: leatherDetail,
    title: "Premium Italian Leather",
    subtitle: "",
    alt: "Leather texture close-up",
  },
  {
    image: craftDetail,
    title: "Handcrafted Excellence",
    subtitle: "",
    alt: "Stitching and hardware detail",
  },
  {
    image: heroBag,
    title: "The Signature Collection",
    subtitle: "",
    alt: "Full product reveal",
    cta: true,
  },
];

const Scene = ({
  image,
  title,
  subtitle,
  alt,
  rotate,
  cta,
}: {
  image: string;
  title: string;
  subtitle: string;
  alt: string;
  rotate?: boolean;
  cta?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, rotate ? 45 : 0]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <img src={image} alt={alt} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40" />
      </motion.div>

      <motion.div
        className="relative z-10 text-center px-6 max-w-2xl"
        style={{ y, opacity, rotateY }}
      >
        <h2 className="font-heading text-4xl md:text-6xl font-light text-primary-foreground tracking-wider italic">
          {title}
        </h2>
        {subtitle && (
          <p className="font-body text-base text-primary-foreground/80 mt-4 tracking-wider font-light">
            {subtitle}
          </p>
        )}
        {cta && (
          <a
            href="#gallery"
            className="inline-block mt-8 px-10 py-3.5 border border-primary-foreground/50 text-primary-foreground font-body text-sm tracking-[0.2em] uppercase hover:bg-primary-foreground/10 transition-all duration-300"
          >
            Explore Collection
          </a>
        )}
      </motion.div>
    </section>
  );
};

const ScrollScenes = () => (
  <div>
    {scenes.map((scene, i) => (
      <Scene key={i} {...scene} />
    ))}
  </div>
);

export default ScrollScenes;
