import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./AfterSection.css";

function AfterSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [40, -30]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    [0.4, 1, 0.55]
  );
  const glowY = useTransform(scrollYProgress, [0, 1], [30, -60]);

  return (
    <section className="after" ref={sectionRef}>
      <motion.div className="after-glow" style={{ y: glowY }} />
      <motion.div
        className="after-inner"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <h2>Continue scrolling</h2>
        <p>This is the rest of the page, after the horizontal scrolling section.</p>
      </motion.div>
    </section>
  );
}

export default AfterSection;
