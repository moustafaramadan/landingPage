import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./Hero.css";

function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const bodyY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const hazeY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const hazeOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0.5, 0.9, 0.2]);

  return (
    <section className="hero" ref={sectionRef}>
      <motion.div
        className="hero-haze"
        style={{ y: hazeY, opacity: hazeOpacity }}
      />
      <motion.div className="hero-orbit" style={{ y: hazeY }} />
      <div className="hero-inner">
        <motion.h1 style={{ y: titleY }}>
          Motion that scrolls sideways.
        </motion.h1>
        <motion.p style={{ y: bodyY }}>
          In this layout the vertical scroll drives a full-width horizontal
          journey — just like graffico.it.
        </motion.p>
      </div>
    </section>
  );
}

export default Hero;
