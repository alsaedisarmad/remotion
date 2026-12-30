import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS } from '../lib/theme';

interface DiagonalLightBeamProps {
  /** Horizontal offset of beam center in px (default 540 centered) */
  centerX?: number;
  /** Center Y in px */
  centerY?: number;
  /** Beam rotation in degrees (negative = leaning right-top to left-bottom matching cover.jpg) */
  angleDeg?: number;
  /** Overall brightness 0..2 */
  intensity?: number;
  /** Width multiplier */
  thickness?: number;
  /** Optional crackle energy 0..1 */
  crackle?: number;
  /** Beam color mode */
  color?: 'cyan' | 'red' | 'green';
  /** Layer z-index */
  zIndex?: number;
  /** Vertical scale factor for shorter divider beams */
  scaleY?: number;
}

export const DiagonalLightBeam: React.FC<DiagonalLightBeamProps> = ({
  centerX = 528,
  centerY = 1090,
  angleDeg = 22.5,
  intensity = 1,
  thickness = 1,
  crackle = 0.7,
  color = 'cyan',
  zIndex = 32,
  scaleY = 1,
}) => {
  const frame = useCurrentFrame();

  const mainColor =
    color === 'red' ? COLORS.redBright : color === 'green' ? COLORS.greenBright : COLORS.cyan;
  const secondaryColor =
    color === 'red' ? '#DC2626' : color === 'green' ? '#059669' : '#0EA5E9';

  const pulse = 0.9 + Math.sin(frame * 0.22) * 0.1;
  const flarePos = ((frame * 14) % 1300) - 650;

  // Deterministic subtle lightning/plasma path along beam seam
  const pts: string[] = [];
  const segs = 22;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const y = (t - 0.5) * 1400;
    const jitter =
      i === 0 || i === segs
        ? 0
        : Math.sin(frame * 0.45 + i * 2.9) * 8 * crackle +
          Math.cos(frame * 0.8 + i * 4.3) * 4 * crackle;
    pts.push(`${50 + jitter},${700 + y}`);
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: centerX,
        top: centerY,
        width: 0,
        height: 0,
        transform: `rotate(${angleDeg}deg) scaleY(${scaleY})`,
        pointerEvents: 'none',
        zIndex,
        opacity: Math.min(1, intensity),
      }}
    >
      {/* Wide atmospheric bloom */}
      <div
        style={{
          position: 'absolute',
          left: -120 * thickness,
          top: -540,
          width: 240 * thickness,
          height: 1180,
          background: `radial-gradient(ellipse 50% 50% at 50% 52%, ${secondaryColor}58 0%, ${mainColor}22 36%, transparent 72%)`,
          opacity: pulse * intensity,
        }}
      />

      {/* Mid cyan laser halo */}
      <div
        style={{
          position: 'absolute',
          left: -34 * thickness,
          top: -510,
          width: 68 * thickness,
          height: 1120,
          background: `radial-gradient(ellipse 50% 48% at 50% 50%, ${mainColor}CC 0%, ${mainColor}44 45%, transparent 76%)`,
          opacity: pulse * intensity,
        }}
      />

      {/* Razor-sharp white-hot core */}
      <div
        style={{
          position: 'absolute',
          left: -3.0 * thickness,
          top: -490,
          width: 6.0 * thickness,
          height: 1080,
          borderRadius: 6,
          background: `linear-gradient(180deg, transparent 0%, ${mainColor} 14%, #FFFFFF 45%, #FFFFFF 55%, ${mainColor} 86%, transparent 100%)`,
          boxShadow: `0 0 20px ${mainColor}, 0 0 44px ${secondaryColor}`,
          opacity: 0.98,
        }}
      />

      {/* Central lens hotspot flare */}
      <div
        style={{
          position: 'absolute',
          left: -160,
          top: -160,
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: `radial-gradient(circle, #FFFFFF 0%, ${mainColor}99 18%, ${secondaryColor}33 48%, transparent 72%)`,
          opacity: 0.85 * pulse * intensity,
        }}
      />

      {/* Traveling plasma pulse node */}
      <div
        style={{
          position: 'absolute',
          left: -26,
          top: ((flarePos + 650) % 900) - 450,
          width: 52,
          height: 160,
          borderRadius: '50%',
          background: `radial-gradient(ellipse, #FFFFFF 0%, ${mainColor}BB 38%, transparent 74%)`,
          opacity: 0.88,
        }}
      />

      {/* Crackling arc SVG along beam seam */}
      {crackle > 0.05 && (
        <svg
          width="100"
          height="960"
          viewBox="0 0 100 1400"
          style={{
            position: 'absolute',
            left: -50,
            top: -460,
            overflow: 'visible',
            opacity: 0.78 * crackle,
          }}
        >
          <polyline
            points={pts.join(' ')}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            style={{ filter: `drop-shadow(0 0 10px ${mainColor})` }}
          />
        </svg>
      )}
    </div>
  );
};
