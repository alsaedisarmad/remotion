import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Camera, Music2 } from 'lucide-react';
import { COLORS, FONT_SANS, SAFE } from '../lib/theme';

// Smoothly shifts inside SAFE area every 9 seconds (270 frames @ 30fps) without covering primary hero content
const POSITIONS = [
  { left: SAFE.left, top: 254 },      // Top-left inside safe area (above HeroTitle at 316)
  { left: 500, top: 254 },            // Top-right (left of 150px right margin)
  { left: SAFE.left, top: 1468 },     // Bottom-left above 400px bottom margin
  { left: 500, top: 1468 },           // Bottom-right above 400px bottom & left of 150px right
];

export const Watermark: React.FC = () => {
  const frame = useCurrentFrame();
  const interval = 270; // 9 seconds
  const seg = Math.floor(frame / interval);
  const local = frame % interval;

  const cur = POSITIONS[seg % POSITIONS.length];
  const next = POSITIONS[(seg + 1) % POSITIONS.length];

  // Smooth slide transition over final 20 frames of each interval
  const t = interpolate(local, [interval - 22, interval], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  const left = cur.left + (next.left - cur.left) * ease;
  const top = cur.top + (next.top - cur.top) * ease;

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 16px',
        borderRadius: 999,
        background: 'rgba(5, 12, 30, 0.52)',
        border: '1px solid rgba(255, 255, 255, 0.20)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)',
        opacity: 0.78,
        zIndex: 90,
        pointerEvents: 'none',
      }}
    >
      <Music2 size={17} color={COLORS.cyan} strokeWidth={2.4} />
      <Camera size={17} color="#F472B6" strokeWidth={2.4} />
      <span
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 700,
          fontSize: 20,
          color: COLORS.white,
          letterSpacing: '0.01em',
          textShadow: '0 1px 6px rgba(0,0,0,0.65)',
        }}
      >
        @sarmad.alsaedi
      </span>
      <span
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 500,
          fontSize: 16,
          color: 'rgba(226,232,240,0.78)',
          borderLeft: '1px solid rgba(255,255,255,0.28)',
          paddingLeft: 9,
          letterSpacing: '0.02em',
        }}
      >
        TikTok | Instagram
      </span>
    </div>
  );
};
