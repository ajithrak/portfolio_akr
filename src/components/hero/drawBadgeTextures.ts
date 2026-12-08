import { BADGE } from './badgeData';
import { BOLT_PATH, CARD, COLORS, FONT, LAYOUT as L, QR_PATH, QR_SIZE } from './badgeLayout';

const SCALE = 1.024; // 1000-unit layout -> 1024px texture width

const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const newCanvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  return c;
};

const drawBolt = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(BOLT_PATH));
  ctx.restore();
};

/** Front face, drawn from the same layout as BadgeCardSvg. Transparent outside the rounded card. */
export async function drawFront(): Promise<HTMLCanvasElement> {
  await Promise.all([
    document.fonts.load(`800 112px ${FONT}`),
    document.fonts.load(`500 46px ${FONT}`),
    document.fonts.load(`600 40px ${FONT}`),
  ]).catch(() => undefined);
  const photo = await loadImage(BADGE.photo).catch(() => null);

  const canvas = newCanvas(CARD.w * SCALE, CARD.h * SCALE);
  const ctx = canvas.getContext('2d')!;
  ctx.scale(SCALE, SCALE);

  roundRect(ctx, 0, 0, CARD.w, CARD.h, CARD.radius);
  ctx.fillStyle = COLORS.surface;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = COLORS.line;
  roundRect(ctx, 2, 2, CARD.w - 4, CARD.h - 4, CARD.radius - 2);
  ctx.stroke();

  roundRect(ctx, L.slot.x, L.slot.y, L.slot.w, L.slot.h, L.slot.r);
  ctx.fillStyle = COLORS.ink;
  ctx.fill();

  drawBolt(ctx, L.bolt.x, L.bolt.y, L.bolt.size, COLORS.violet);
  ctx.fillStyle = COLORS.white;
  ctx.font = `${L.wordmark.weight} ${L.wordmark.size}px ${FONT}`;
  ctx.fillText(BADGE.brand, L.wordmark.x, L.wordmark.y);

  ctx.save();
  roundRect(ctx, L.photo.x, L.photo.y, L.photo.w, L.photo.h, L.photo.r);
  ctx.fillStyle = COLORS.line;
  ctx.fill();
  ctx.clip();
  if (photo) {
    // object-fit: cover
    const iw = photo.naturalWidth || 400;
    const ih = photo.naturalHeight || 400;
    const s = Math.max(L.photo.w / iw, L.photo.h / ih);
    const dw = iw * s;
    const dh = ih * s;
    ctx.drawImage(photo, L.photo.x + (L.photo.w - dw) / 2, L.photo.y + (L.photo.h - dh) / 2, dw, dh);
  }
  ctx.restore();

  ctx.fillStyle = COLORS.white;
  ctx.font = `${L.name.weight} ${L.name.size}px ${FONT}`;
  ctx.letterSpacing = '-3px';
  ctx.fillText(BADGE.name, L.name.x, L.name.y);
  ctx.letterSpacing = '0px';

  ctx.fillStyle = COLORS.slate;
  ctx.font = `${L.role.weight} ${L.role.size}px ${FONT}`;
  ctx.fillText(BADGE.role, L.role.x, L.role.y);

  ctx.strokeStyle = COLORS.line;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(L.divider.x1, L.divider.y);
  ctx.lineTo(L.divider.x2, L.divider.y);
  ctx.stroke();

  ctx.fillStyle = COLORS.slate;
  ctx.font = `${L.caption.weight} ${L.caption.size}px ${FONT}`;
  ctx.fillText(BADGE.qrCaption, L.caption.x, L.caption.y);
  ctx.fillStyle = COLORS.violet;
  ctx.font = `${L.url.weight} ${L.url.size}px ${FONT}`;
  ctx.fillText(BADGE.qrUrlLabel, L.url.x, L.url.y);

  roundRect(ctx, L.qr.x, L.qr.y, L.qr.size, L.qr.size, L.qr.r);
  ctx.fillStyle = COLORS.white;
  ctx.fill();
  const inner = L.qr.size - L.qr.pad * 2;
  ctx.save();
  ctx.translate(L.qr.x + L.qr.pad, L.qr.y + L.qr.pad);
  ctx.scale(inner / QR_SIZE, inner / QR_SIZE);
  ctx.fillStyle = COLORS.ink;
  ctx.fill(new Path2D(QR_PATH));
  ctx.restore();

  return canvas;
}

/** Back face: the frontend.layer mark, centred. */
export function drawBack(): HTMLCanvasElement {
  const canvas = newCanvas(CARD.w * SCALE * 0.5, CARD.h * SCALE * 0.5);
  const ctx = canvas.getContext('2d')!;
  ctx.scale(SCALE * 0.5, SCALE * 0.5);
  roundRect(ctx, 0, 0, CARD.w, CARD.h, CARD.radius);
  ctx.fillStyle = COLORS.surface;
  ctx.fill();
  roundRect(ctx, L.slot.x, L.slot.y, L.slot.w, L.slot.h, L.slot.r);
  ctx.fillStyle = COLORS.ink;
  ctx.fill();
  drawBolt(ctx, CARD.w / 2 - 110, CARD.h / 2 - 190, 220, COLORS.violet);
  ctx.fillStyle = COLORS.white;
  ctx.font = `600 64px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(BADGE.brand, CARD.w / 2, CARD.h / 2 + 120);
  return canvas;
}

/** Lanyard strap: violet with the wordmark repeated along it. */
export function drawStrap(): HTMLCanvasElement {
  const canvas = newCanvas(512, 64);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = COLORS.violet;
  ctx.fillRect(0, 0, 512, 64);
  ctx.fillStyle = COLORS.ink;
  ctx.font = `600 26px ${FONT}`;
  ctx.textBaseline = 'middle';
  drawBolt(ctx, 24, 18, 28, COLORS.ink);
  ctx.fillText(BADGE.brand, 60, 33);
  drawBolt(ctx, 280, 18, 28, COLORS.ink);
  ctx.fillText(BADGE.brand, 316, 33);
  return canvas;
}
