import { motion, useScroll, useSpring } from "framer-motion";
import SiteHeader from "./components/SiteHeader/SiteHeader";
import Hero from "./components/Hero/Hero";
import HorizontalSection from "./components/HorizontalSection/HorizontalSection";
import AfterSection from "./components/AfterSection/AfterSection";
import "./App.css";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2,
  });

  return (
    <motion.div className="page">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <SiteHeader />
      <Hero />
      <HorizontalSection />
      <AfterSection />
    </motion.div>
  );
}

export default App;
