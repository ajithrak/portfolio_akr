import React from 'react';
import { BADGE } from './badgeData';
import { BOLT_PATH, CARD, COLORS, FONT, LAYOUT as L, QR_PATH, QR_SIZE } from './badgeLayout';

/** The badge face as inline SVG. Used for first paint, mobile and reduced motion. */
export const BadgeCardSvg: React.FC<{ className?: string }> = ({ className }) => {
  const qrInner = L.qr.size - L.qr.pad * 2;
  return (
    <svg
      viewBox={`0 0 ${CARD.w} ${CARD.h}`}
      className={className}
      role="img"
      aria-label={`${BADGE.name}, ${BADGE.role}, ${BADGE.brand}`}
      style={{ fontFamily: FONT }}
    >
      <defs>
        <clipPath id="badge-photo-clip">
          <rect x={L.photo.x} y={L.photo.y} width={L.photo.w} height={L.photo.h} rx={L.photo.r} />
        </clipPath>
      </defs>

      <rect width={CARD.w} height={CARD.h} rx={CARD.radius} fill={COLORS.surface} />
      <rect
        x="2" y="2" width={CARD.w - 4} height={CARD.h - 4} rx={CARD.radius - 2}
        fill="none" stroke={COLORS.line} strokeWidth="4"
      />
      <rect x={L.slot.x} y={L.slot.y} width={L.slot.w} height={L.slot.h} rx={L.slot.r} fill={COLORS.ink} />

      <path
        d={BOLT_PATH}
        fill={COLORS.violet}
        transform={`translate(${L.bolt.x} ${L.bolt.y}) scale(${L.bolt.size / 24})`}
      />
      <text x={L.wordmark.x} y={L.wordmark.y} fill={COLORS.white} fontSize={L.wordmark.size} fontWeight={L.wordmark.weight}>
        {BADGE.brand}
      </text>

      <rect x={L.photo.x} y={L.photo.y} width={L.photo.w} height={L.photo.h} rx={L.photo.r} fill={COLORS.line} />
      <image
        href={BADGE.photo}
        x={L.photo.x} y={L.photo.y} width={L.photo.w} height={L.photo.h}
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#badge-photo-clip)"
      />

      <text x={L.name.x} y={L.name.y} fill={COLORS.white} fontSize={L.name.size} fontWeight={L.name.weight} letterSpacing="-3">
        {BADGE.name}
      </text>
      <text x={L.role.x} y={L.role.y} fill={COLORS.slate} fontSize={L.role.size} fontWeight={L.role.weight}>
        {BADGE.role}
      </text>

      <line x1={L.divider.x1} x2={L.divider.x2} y1={L.divider.y} y2={L.divider.y} stroke={COLORS.line} strokeWidth="3" />

      <text x={L.caption.x} y={L.caption.y} fill={COLORS.slate} fontSize={L.caption.size} fontWeight={L.caption.weight}>
        {BADGE.qrCaption}
      </text>
      <text x={L.url.x} y={L.url.y} fill={COLORS.violet} fontSize={L.url.size} fontWeight={L.url.weight}>
        {BADGE.qrUrlLabel}
      </text>

      <rect x={L.qr.x} y={L.qr.y} width={L.qr.size} height={L.qr.size} rx={L.qr.r} fill={COLORS.white} />
      <path
        d={QR_PATH}
        fill={COLORS.ink}
        shapeRendering="crispEdges"
        transform={`translate(${L.qr.x + L.qr.pad} ${L.qr.y + L.qr.pad}) scale(${qrInner / QR_SIZE})`}
      />
    </svg>
  );
};
