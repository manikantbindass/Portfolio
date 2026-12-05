"use client";
import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-[60] h-0.5">
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX: scrollYProgress,
          background: "linear-gradient(90deg, var(--accent), var(--accent2), var(--teal))",
          boxShadow: "0 0 10px color-mix(in srgb, var(--accent) 60%, transparent)",
        }}
      />
    </div>
  );
}
