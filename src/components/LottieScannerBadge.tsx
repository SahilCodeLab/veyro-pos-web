import React from 'react';
import Lottie from 'lottie-react';

// Minimal valid Lottie JSON for a subtle pulsing orange scan ring
const SCAN_RING_LOTTIE = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 64,
  h: 64,
  nm: 'ScanRing',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Ring',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [100] },
            { t: 30, s: [35] },
            { t: 60, s: [100] },
          ],
        },
        s: {
          a: 1,
          k: [
            { t: 0, s: [75, 75, 100] },
            { t: 30, s: [105, 105, 100] },
            { t: 60, s: [75, 75, 100] },
          ],
        },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        r: { a: 0, k: 0 },
      },
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [40, 40] },
        },
        {
          ty: 'st',
          c: { a: 0, k: [1, 0.42, 0, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 },
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

interface LottieScannerBadgeProps {
  className?: string;
}

export const LottieScannerBadge: React.FC<LottieScannerBadgeProps> = ({ className = 'h-7 w-7' }) => {
  try {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <Lottie animationData={SCAN_RING_LOTTIE} loop autoplay className="h-full w-full" />
      </div>
    );
  } catch {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="#FF6B00"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="9" />
      </svg>
    );
  }
};
