import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { SITE } from '../../data/site';

type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md';

// Primary text uses --color-on-accent: ink on the dark accent (4.9:1; white would be 3.8:1 and fail AA),
// white on the darker light-theme accent (5.8:1).
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-soft',
  secondary: 'border border-line-strong text-fg hover:border-accent/60 hover:bg-fg/[0.03]',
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

interface ExternalButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Opens in a new tab with rel="noopener noreferrer" (default). */
  newTab?: boolean;
}

/** A button-styled link to another site. */
export const ExternalButton: React.FC<ExternalButtonProps> = ({
  href,
  children,
  variant,
  size,
  className,
  newTab = true,
}) => (
  <a
    href={href}
    className={buttonClass(variant, size, className)}
    {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
  >
    {children}
    {newTab && <span className="sr-only"> (opens in a new tab)</span>}
  </a>
);

/** "Book a call": a plain Calendly link, no embedded widget. */
export const BookCallButton: React.FC<{ variant?: Variant; size?: Size; className?: string; label?: string }> = ({
  variant = 'secondary',
  size,
  className,
  label = 'Book a call',
}) => (
  <ExternalButton href={SITE.bookCallUrl} variant={variant} size={size} className={className}>
    {label}
    <span aria-hidden="true">↗</span>
  </ExternalButton>
);
