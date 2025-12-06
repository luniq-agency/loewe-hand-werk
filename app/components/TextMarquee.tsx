"use client"

import React, { useEffect, useRef, useState } from "react";

type MarqueeProps = {
  children: React.ReactNode;
  /** scrolling speed in pixels per second (higher = faster) */
  speed?: number;
  /** set to true to pause animation when hovering */
  pauseOnHover?: boolean;
  /** reverse direction */
  reverse?: boolean;
  /** optional extra classes for container */
  className?: string;
};

// Reusable, accessible marquee component for Next.js (React).
// - Uses duplicated content technique for a smooth infinite loop
// - Calculates animation duration from measured widths and speed
// - Respects prefers-reduced-motion and supports pause-on-hover
// - Tailwind-ready classes included (no Tailwind required)

export default function Marquee({
  children,
  speed = 60,
  pauseOnHover = true,
  reverse = false,
  className = "",
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [duration, setDuration] = useState<number | null>(null);

  useEffect(() => {
    function compute() {
      const container = containerRef.current;
      const content = contentRef.current;
      if (!container || !content) return;

      // contentWidth: width of one copy of the scrolling content
      const contentWidth = content.getBoundingClientRect().width;
      const containerWidth = container.getBoundingClientRect().width;

      // If content is shorter than container, we still want it to move across
      // distance = contentWidth + containerWidth so the translation looks continuous
      const distance = contentWidth + containerWidth;

      // speed is px per second -> duration in seconds
      const calculated = Math.max(4, distance / Math.max(1, speed));
      setDuration(calculated);
    }

    // compute once + on resize
    compute();
    const ro = new ResizeObserver(compute);
    if (containerRef.current) ro.observe(containerRef.current);
    if (contentRef.current) ro.observe(contentRef.current);
    window.addEventListener("load", compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("load", compute);
    };
  }, [children, speed]);

  // CSS classes. You can replace these with raw CSS if you prefer.
  // Tailwind-ready utility classes are used but component works without Tailwind too.
  const base = `marquee-wrapper`;
  const trackStyle: React.CSSProperties = {
    display: "inline-flex",
    whiteSpace: "nowrap",
    // CSS variable --marquee-duration is set inline so it updates reactively
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
    animationName: duration ? (reverse ? "marquee-reverse" : "marquee") : undefined,
    animationDuration: duration ? `${duration}s` : undefined,
  };

  // pause-on-hover effect (only by adding `:hover { animation-play-state: paused }` via inline style isn't possible),
  // so we'll toggle a class on hover to control `animationPlayState`.
  const [isHovered, setHovered] = useState(false);

  // Respect prefers-reduced-motion
  const prefersReduced = typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    // disable animation if user prefers reduced motion
    trackStyle.animationName = undefined;
    trackStyle.transform = "none";
  }

  // Inline styles for the moving track; play state toggled when hovered
  const playStateStyle: React.CSSProperties = isHovered && pauseOnHover ? { animationPlayState: "paused" } : {};

  return (
    <div
      ref={containerRef}
      className={base}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={typeof children === "string" ? (children as string) : undefined}
    >
      {/* The track contains two identical copies of the content for seamless looping */}
      <div
        style={{ display: "flex", alignItems: "center" }}
      >
        <div
          ref={contentRef}
          style={{ ...trackStyle, ...playStateStyle }}
          className="marquee-track"
          // inner content block
        >
          <div style={{ display: "inline-block", paddingRight: 24 }} className="marquee-item">
            {children}
          </div>
          <div style={{ display: "inline-block", paddingRight: 24 }} className="marquee-item">
            {children}
          </div>
        </div>
      </div>

      {/* Minimal CSS required for the animation. Put this into a global stylesheet (globals.css)
          or keep it here inside a style tag if your project allows JSX-style <style jsx global>. */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        /* .marquee-track will be sized to fit both copies side-by-side; translateX uses percentage of that element */
        .marquee-track {
          will-change: transform;
        }

        /* When there is no animation (prefers-reduced-motion) make sure the content is visible statically */
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}

/*
Usage example (Next.js page or component):

import Marquee from './components/NextJS_Marquee_Component';

export default function Home() {
  return (
    <div className="p-6">
      <Marquee speed={100} pauseOnHover reverse={false} className="text-lg">
        🚀 This is a continuous marquee — it pauses on hover and respects reduced motion.
      </Marquee>
    </div>
  );
}

Notes:
- If you use Tailwind, adjust classes as you wish. If not, the component still works because core styles are inline/global.
- The component measures widths and calculates an animation duration so the scrolling feels smooth at different screen sizes.
- To tweak behaviour: change `speed` (px/sec) or set `pauseOnHover={false}`.
*/
