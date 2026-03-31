import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroBag from "@/assets/hero-bag.jpg";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative h-screen overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale }}>
        <video
          src="/videos/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/30" />
      </motion.div>

      <motion.div
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
        style={{ opacity }}
      >
        <motion.h1
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-light text-primary-foreground tracking-wider leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Timeless Elegance
          <br />
          <span className="italic font-light">in Every Stitch</span>
        </motion.h1>

        <motion.p
          className="font-body text-base md:text-lg text-primary-foreground/80 mt-6 tracking-wider font-light max-w-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Luxury handbags crafted for the modern woman.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <a
            href="#collection"
            className="px-10 py-3.5 bg-primary-foreground/10 border border-primary-foreground/40 text-primary-foreground font-body text-sm tracking-[0.2em] uppercase backdrop-blur-sm hover:bg-primary-foreground/20 transition-all duration-300"
          >
            Explore Collection
          </a>
          <a
            href="#craftsmanship"
            className="px-10 py-3.5 border border-primary-foreground/40 text-primary-foreground font-body text-sm tracking-[0.2em] uppercase hover:bg-primary-foreground/10 transition-all duration-300"
          >
            Discover Craftsmanship
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
