import React from 'react';
import { motion } from 'framer-motion';

/**
 * Subtle fade-up on first scroll into view. Movement is dropped automatically for
 * visitors who prefer reduced motion (MotionConfig reducedMotion="user" in App).
 */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}> = ({ children, delay = 0, className, as = 'div' }) => {
  const Comp = as === 'li' ? motion.li : motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
};

export const SectionLabel: React.FC<{ index: string; children: React.ReactNode }> = ({ index, children }) => (
  <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
    <span className="text-accent">{index}</span>
    <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
    {children}
  </p>
);
