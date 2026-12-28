import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { SITE } from '../../data/site';
import { buttonClass, type Size, type Variant } from './buttonClass';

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
  </ExternalButton>
);
