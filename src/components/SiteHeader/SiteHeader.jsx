import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./SiteHeader.css";

function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 140], [0, -12]);
  const headerBg = useTransform(
    scrollY,
    [0, 120],
    ["rgba(255, 255, 255, 0.55)", "rgba(255, 255, 255, 0.9)"]
  );
  const headerShadow = useTransform(
    scrollY,
    [0, 120],
    ["0 8px 30px rgba(0,0,0,0)", "0 18px 40px rgba(0,0,0,0.15)"]
  );

  return (
    <motion.header
      className={`site-header${isOpen ? " menu-open" : ""}`}
      style={{ y: headerY, backgroundColor: headerBg, boxShadow: headerShadow }}
    >
      <div className="brand">
        <span className="mark">G</span>raffico
      </div>
      <nav className="nav" id="site-nav">
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">Projects</a>
        <a href="#">Team</a>
        <a href="#">Blog</a>
        <a href="#">Contact</a>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        aria-controls="site-nav"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="menu-bar" />
        <span className="menu-bar" />
        <span className="menu-bar" />
      </button>
    </motion.header>
  );
}

export default SiteHeader;
