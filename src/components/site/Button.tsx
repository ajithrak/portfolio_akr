import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md';

// Primary uses ink text on the accent: 4.9:1 contrast (white on #7C6FF7 would be 3.8:1 and fail AA).
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent text-ink hover:bg-accent-soft',
  secondary: 'border border-line-strong text-fg hover:border-accent/60 hover:bg-white/[0.03]',
};

const SIZES: Record<Size, string> = {
  sm: 'h-11 px-4 text-sm md:h-9',
  md: 'h-12 px-6 text-[15px]',
};

const base =
  'inline-flex items-center gap-2 rounded-lg font-semibold transition-colors duration-200 whitespace-nowrap';

const buttonClass = (variant: Variant = 'primary', size: Size = 'md', extra = '') =>
  `${base} ${VARIANTS[variant]} ${SIZES[size]} ${extra}`.trim();

interface ButtonLinkProps extends Omit<LinkProps, 'className'> {
  variant?: Variant;
  size?: Size;
  className?: string;
}

export const ButtonLink: React.FC<ButtonLinkProps> = ({ variant, size, className, ...props }) => (
  <Link {...props} className={buttonClass(variant, size, className)} />
);
