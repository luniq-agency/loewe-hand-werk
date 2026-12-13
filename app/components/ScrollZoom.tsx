"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

interface ScrollProps {
  denom?: string;
  children: ReactNode;
  margin?: number;
}
export default function ScrollZoom({ denom, children, margin }: ScrollProps) {
  const ref = useRef(null);

  // Fortschritt des Scrollens über dem Element
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"], 
    // start: Bild kommt in Sicht
    // end: Bild verlässt Sicht
  });

  // Skaliere das Bild von 0.9 → 1.1
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.75, 1]);

  return (
    <motion.div ref={ref} style={{ scale }} id={denom}>
      {children}
    </motion.div>
  );
}
