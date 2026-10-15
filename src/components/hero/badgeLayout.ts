import { QR_ROWS } from './qrMatrix';

/**
 * Card face layout in a 1000 × 1400 unit space. Both renderers read this:
 * the inline SVG (static card) and the canvas texture (3D card), so they match.
 */
export const CARD = { w: 1000, h: 1400, radius: 56 } as const;

export const COLORS = {
  ink: '#12111A',
  surface: '#1C1B26',
  line: '#2E2C3D',
  violet: '#7C6FF7',
  white: '#FFFFFF',
  slate: '#94A3B8',
} as const;

export const FONT = "'Inter Variable', Inter, system-ui, sans-serif";

export const LAYOUT = {
  slot: { x: 410, y: 52, w: 180, h: 36, r: 18 },
  bolt: { x: 70, y: 138, size: 64 },
  wordmark: { x: 148, y: 186, size: 40, weight: 600 },
  photo: { x: 70, y: 250, w: 860, h: 620, r: 36 },
  name: { x: 70, y: 990, size: 112, weight: 800 },
  role: { x: 70, y: 1062, size: 46, weight: 500 },
  divider: { x1: 70, x2: 930, y: 1112 },
  caption: { x: 70, y: 1222, size: 38, weight: 500 },
  url: { x: 70, y: 1278, size: 34, weight: 600 },
  qr: { x: 720, y: 1140, size: 210, pad: 14, r: 16 },
} as const;

/** Lightning-bolt mark, drawn in a 24 × 24 box. */
export const BOLT_PATH = 'M13.5 1.5 4 13.5h6.5L9 22.5l10-13h-6.75L13.5 1.5Z';

/** One SVG path for the whole QR code, in module units (1 module = 1 unit). */
export const QR_SIZE = QR_ROWS.length;
export const QR_PATH = QR_ROWS.flatMap((row, y) =>
  [...row].map((bit, x) => (bit === '1' ? `M${x} ${y}h1v1h-1z` : ''))
).join('');
