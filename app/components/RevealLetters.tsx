// components/RevealLetters.tsx
"use client";

import { useRef } from "react";
import { motion, useInView, Variants, cubicBezier  } from "framer-motion";

interface RevealLettersProps {
  text: string;
  className?: string;
  /**
   * Delay between characters in seconds (stagger)
   * Example: 0.03 => 30ms per character
   */
  charDelay?: number;
  /**
   * Duration of each character animation in seconds
   */
  duration?: number;
  /**
   * Initial vertical offset for the characters
   */
  initialY?: number;
  /**
   * Wenn true: startet erst, wenn das Element in den Viewport kommt
   */
  revealOnView?: boolean;
  /**
   * if revealOnView true -> reveal only once or every time it enters view
   */
  once?: boolean;
  /**
   * optional delay before the whole animation starts (s)
   */
  delay?: number;
}

/**
 * RevealLetters
 * - zeigt Text buchstabenweise (inkl. Emojis / Unicode korrekt)
 * - ist screen-reader-friendly (aria-label)
 */
export default function RevealLetters({
  text,
  className,
  charDelay = 0.03,
  duration = 0.45,
  initialY = 6,
  revealOnView = true,
  once = true,
  delay = 0,
}: RevealLettersProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once, margin: "-100px" });

  // use Array.from to preserve surrogate pairs (emojis) correctly
  const letters = Array.from(text);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: charDelay,
        delayChildren: delay,
      },
    },
  };

  const charVariants: Variants = {
  hidden: { opacity: 0, y: initialY },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease: cubicBezier(0.22, 0.8, 0.34, 1) },
  },
};

  // If not revealOnView -> always animate visible
  const animateState = revealOnView ? (inView ? "visible" : "hidden") : "visible";

  return (
    // outer wrapper is accessible for screen readers; aria-label contains full text
    <motion.span
      ref={ref as any}
      className={className}
      role="text"
      aria-label={text}
      style={{ display: "flex", lineHeight: 1, justifyContent: "center"}}
      variants={containerVariants}
      initial="hidden"
      animate={animateState}
    >
      {letters.map((char, i) => {
        // preserve visible spaces (non-breaking) so layout remains
        const displayChar = char === " " ? "\u00A0" : char;
        return (
          <motion.span
            key={`${char}-${i}`}
            variants={charVariants}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              willChange: "transform, opacity",
            }}
            aria-hidden // screenreader already gets the whole string from aria-label above
          >
            {displayChar}
          </motion.span>
        );
      })}
    </motion.span>
  );
}
