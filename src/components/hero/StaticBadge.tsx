import React from 'react';
import { BadgeCardSvg } from './BadgeCardSvg';

type Props = {
  /** "stage": absolutely placed to match the 3D pose. "inline": in normal flow, for small screens. */
  variant: 'stage' | 'inline';
  sway?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** CSS/SVG badge on a strap. No JavaScript animation; the sway is a one-off CSS keyframe. */
export const StaticBadge: React.FC<Props> = ({ variant, sway = true, className = '', style }) => (
  <div
    className={`badge-rig badge-rig--${variant} ${sway ? 'badge-rig--sway' : ''} ${className}`}
    style={style}
  >
    <div className="badge-rig__strap" aria-hidden="true" />
    <div className="badge-rig__clip" aria-hidden="true" />
    <div className="badge-rig__card">
      <BadgeCardSvg />
    </div>
  </div>
);
