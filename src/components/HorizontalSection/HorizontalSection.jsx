import { useRef, useEffect } from "react";
import { motion, useTransform, useSpring } from "framer-motion";
import "./HorizontalSection.css";

const panels = [
  {
    title: "Space for your story",
    subtitle: "Scroll down to glide content sideways like a film.",
    mediaType: "image",
    mediaSrc:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80",
    bg: "rgba(255, 255, 255, 0.04)",
  },
  {
    title: "Full-width panels",
    subtitle: "Each section locks in place, then slides out as you scroll.",
    mediaType: "image",
    mediaSrc:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80",
    bg: "rgba(255, 255, 255, 0.06)",
  },
  {
    title: "Smooth experience",
    subtitle: "Desktop + mobile use the same scroll rhythm.",
    mediaType: "image",
    mediaSrc:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80",
    bg: "rgba(255, 255, 255, 0.08)",
  },
  {
    title: "Creative design",
    subtitle: "Innovative layouts that engage users.",
    mediaType: "image",
    mediaSrc:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    bg: "rgba(255, 255, 255, 0.1)",
  },
  {
    title: "Advanced Interactions",
    subtitle: "Interactive elements that engage users deeply.",
    mediaType: "image",
    mediaSrc:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80",
    bg: "rgba(255, 255, 255, 0.12)",
  },
];

function ArcPanel({ panel, index, progress }) {
  const focus = useTransform(progress, (p) => {
    const t = p * 4 - index;
    return 1 - Math.min(1, Math.abs(t));
  });

  const titleSize = useTransform(focus, [0, 1], ["2rem", "3rem"]);
  const titleLetter = useTransform(focus, [0, 1], ["0.02em", "-0.02em"]);
  const titleWeight = useTransform(focus, [0, 1], [500, 700]);
  const bodyOpacity = useTransform(focus, [0, 1], [0.55, 1]);
  const mediaScale = useTransform(focus, [0, 1], [0.92, 1]);
  const mediaFilter = useTransform(focus, (v) => `saturate(${0.8 + v * 0.3})`);
  const panelOpacity = useTransform(focus, [0, 0.35, 1], [0.35, 0.7, 1]);
  const panelY = useTransform(focus, [0, 1], [80, 0]);
  const panelRotate = useTransform(focus, [0, 1], [-6, 0]);
  const mediaY = useTransform(focus, [0, 1], [30, -20]);
  const mediaRotate = useTransform(focus, [0, 1], [6, 0]);

  return (
    <motion.div
      className="horizontal-panel"
      style={{
        background: panel.bg,
        opacity: panelOpacity,
        y: panelY,
        rotate: panelRotate,
      }}
    >
      <div className="panel-copy">
        <motion.h2
          style={{
            fontSize: titleSize,
            letterSpacing: titleLetter,
            fontWeight: titleWeight,
          }}
        >
          {panel.title}
        </motion.h2>
        <motion.p style={{ opacity: bodyOpacity }}>{panel.subtitle}</motion.p>
      </div>
      <motion.div
        className="panel-media"
        style={{
          scale: mediaScale,
          filter: mediaFilter,
          y: mediaY,
          rotate: mediaRotate,
        }}
      >
        {panel.mediaType === "video" ? (
          <video
            src={panel.mediaSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
        ) : (
          <img src={panel.mediaSrc} alt={panel.title} />
        )}
      </motion.div>
    </motion.div>
  );
}

function HorizontalSection() {
  const sectionRef = useRef(null);
  const lastTouchRef = useRef({ x: 0, y: 0 });

  const progress = useSpring(0, { stiffness: 50, damping: 30 });
  const x = useTransform(progress, [0, 1], ["0%", "-80%"]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

    const applyDelta = (primaryDelta, scale = 1) => {
      const current = progress.get();

      // If we're already at the end and the user scrolls down, allow normal page scrolling.
      if (current >= 1 && primaryDelta > 0) return false;
      // If we're at the start and the user scrolls up, allow normal page scrolling.
      if (current <= 0 && primaryDelta < 0) return false;

      let newProgress = clamp(
        current + primaryDelta * 0.0006 * scale,
        0,
        1
      );

      // Snap logic for 4 panels (stop at the last one)
      if (primaryDelta > 0) {
        // scrolling forward (down/right)
        if (newProgress > 0.25 && current <= 0.25) newProgress = 0.5;
        else if (newProgress > 0.5 && current <= 0.5) newProgress = 0.75;
        else if (newProgress > 0.75 && current <= 0.75) newProgress = 1;
      } else {
        // scrolling back (up/left)
        if (newProgress < 0.75 && current >= 0.75) newProgress = 0.5;
        else if (newProgress < 0.5 && current >= 0.5) newProgress = 0.25;
        else if (newProgress < 0.25 && current >= 0.25) newProgress = 0;
      }

      progress.set(newProgress);
      return true;
    };

    const onWheel = (event) => {
      const rect = section.getBoundingClientRect();
      const inSection =
        rect.top <= 0 && rect.bottom >= window.innerHeight * 0.8;
      if (!inSection) return;

      const primaryDelta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      const handled = applyDelta(primaryDelta);
      if (handled) event.preventDefault();
    };

    const onTouchStart = (event) => {
      if (event.touches.length !== 1) return;
      const touch = event.touches[0];
      lastTouchRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const onTouchMove = (event) => {
      if (event.touches.length !== 1) return;
      const rect = section.getBoundingClientRect();
      const inSection =
        rect.top <= 0 && rect.bottom >= window.innerHeight * 0.8;
      if (!inSection) return;

      const touch = event.touches[0];
      const last = lastTouchRef.current;
      const dx = last.x - touch.clientX;
      const dy = last.y - touch.clientY;
      lastTouchRef.current = { x: touch.clientX, y: touch.clientY };

      const primaryDelta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      const handled = applyDelta(primaryDelta, 2.4);
      if (handled) event.preventDefault();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    section.addEventListener("touchstart", onTouchStart, { passive: true });
    section.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      section.removeEventListener("touchstart", onTouchStart);
      section.removeEventListener("touchmove", onTouchMove);
    };
  }, [progress]);

  return (
    <section
      className="horizontal"
      ref={sectionRef}
      style={{ "--panel-count": panels.length }}
    >
      <div className="horizontal-stick">
        <motion.div className="horizontal-track" style={{ x }}>
          {panels.map((panel, index) => (
            <ArcPanel
              key={panel.title}
              panel={panel}
              index={index}
              progress={progress}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default HorizontalSection;
