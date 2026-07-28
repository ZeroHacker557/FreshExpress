"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Stagger index — each step adds 60ms. */
  index?: number;
  delay?: number;
  y?: number;
  className?: string;
};

/**
 * The single entrance animation used across the site:
 * 500ms, y+16, opacity 0→1, 60ms stagger, fires once on scroll-into-view.
 * Collapses to a plain fade-free render under prefers-reduced-motion.
 */
export function Reveal({ children, index = 0, delay = 0, y = 16, className }: Props) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{
        duration: 0.5,
        delay: delay + index * 0.06,
        ease: [0.2, 0.8, 0.2, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
