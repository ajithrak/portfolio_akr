import React from 'react';

/**
 * Marks content for a subtle fade-up on scroll. The content is rendered fully
 * visible in the HTML; RevealManager only hides elements that start below the
 * fold, after JavaScript has loaded, and only when the visitor allows motion.
 * If scripts fail or are slow, nothing is ever hidden.
 */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}> = ({ children, delay = 0, className = '', as = 'div' }) => {
  const Comp = as;
  return (
    <Comp
      data-reveal=""
      className={className}
      style={delay ? ({ '--reveal-delay': `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </Comp>
  );
};

export const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
    <span className="h-px w-8 bg-accent" aria-hidden="true" />
    {children}
  </p>
);
