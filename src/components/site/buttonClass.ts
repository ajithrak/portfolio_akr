export type Variant = 'primary' | 'secondary';
export type Size = 'sm' | 'md';

// One button colour, the accent: filled, or outlined on a light tint of it, and each turns into the other on hover.
// Text on it uses --color-on-accent (5.8:1 on light, 4.9:1 on dark).
const VARIANTS: Record<Variant, string> = {
  primary: 'border border-accent bg-accent text-on-accent hover:bg-ink hover:text-accent',
  secondary: 'border border-accent bg-accent/10 text-accent-soft hover:bg-accent hover:text-on-accent',
};

const SIZES: Record<Size, string> = {
  sm: 'h-11 px-4 text-sm md:h-9',
  md: 'h-12 px-6 text-[15px]',
};

const base = 'inline-flex items-center gap-2 rounded-md font-semibold transition-colors duration-200 whitespace-nowrap';

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md', extra = '') =>
  `${base} ${VARIANTS[variant]} ${SIZES[size]} ${extra}`.trim();
