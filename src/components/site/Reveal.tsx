import React from 'react';

/** Small line above a heading, for sections whose heading needs context. */
export const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-sm font-medium text-muted">{children}</p>
);
