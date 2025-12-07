"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollZoom({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);

  // Fortschritt des Scrollens über dem Element
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"], 
    // start: Bild kommt in Sicht
    // end: Bild verlässt Sicht
  });

  // Skaliere das Bild von 0.9 → 1.1
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1.1]);

  return (
    <motion.div ref={ref} style={{ scale }}>
      {children}
    </motion.div>
  );
}
