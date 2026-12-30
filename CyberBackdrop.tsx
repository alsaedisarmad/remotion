import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLORS, FONT_MONO } from '../lib/theme';

interface CyberBackdropProps {
  tint?: 'dual' | 'frontend' | 'backend' | 'danger' | 'neutral';
  gridOpacity?: number;
  showBinary?: boolean;
  intensity?: number;
}

// Deterministic pseudo-random helper (never Math.random inside Remotion render!)
export const seeded = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

export const CyberBackdrop: React.FC<CyberBackdropProps> = ({
  tint = 'dual',
  gridOpacity = 1,
  showBinary = true,
  intensity = 1,
}) => {
  const frame = useCurrentFrame();

  const particles = useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => ({
      x: seeded(i * 3.1) * 100,
      y: seeded(i * 7.3) * 100,
      size: 2 + seeded(i * 11.7) * 3.5,
      speed: 0.06 + seeded(i * 5.9) * 0.14,
      warm: tint === 'frontend' || (tint === 'dual' && seeded(i * 2.3) < 0.42),
      opacity: 0.18 + seeded(i * 13.1) * 0.5,
    }));
  }, [tint]);

  const binaryColumns = useMemo(() => {
    return [
      { left: 32, speed: 1.15, offset: 120, chars: '01101001101011001010' },
      { left: 92, speed: 0.85, offset: 480, chars: '10110010110101100101' },
      { left: 790, speed: 1.3, offset: 220, chars: '01011010100101110100' },
      { left: 855, speed: 0.92, offset: 640, chars: '11001011001010110010' },
      { left: 965, speed: 1.08, offset: 40, chars: '10001101010110101101' },
      { left: 1020, speed: 0.78, offset: 360, chars: '01110100110101010110' },
    ];
  }, []);

  const leftGlow =
    tint === 'frontend'
      ? 'rgba(244, 85, 141, 0.30)'
      : tint === 'danger'
        ? 'rgba(239, 68, 68, 0.24)'
        : tint === 'backend'
          ? 'rgba(0, 240, 255, 0.10)'
          : 'rgba(124, 58, 237, 0.26)';

  const rightGlow =
    tint === 'frontend'
      ? 'rgba(255, 146, 72, 0.22)'
      : tint === 'danger'
        ? 'rgba(185, 28, 28, 0.28)'
        : 'rgba(0, 240, 255, 0.22)';

  const gridShiftY = (frame * 0.35) % 64;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 95% 70% at 50% 42%, #0a1b3d 0%, ${COLORS.navyMid} 48%, ${COLORS.navyDeep} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Dynamic world glow orbs (soft radial gradients without expensive CPU blur) */}
      <div
        style={{
          position: 'absolute',
          left: -180 + Math.sin(frame * 0.015) * 30,
          top: 520 + Math.cos(frame * 0.012) * 28,
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${leftGlow} 0%, transparent 68%)`,
          opacity: intensity,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: -180 + Math.cos(frame * 0.016) * 26,
          top: 660 + Math.sin(frame * 0.013) * 32,
          width: 820,
          height: 820,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${rightGlow} 0%, transparent 68%)`,
          opacity: intensity,
        }}
      />
      {/* Upper subtle blue crown light behind title */}
      <div
        style={{
          position: 'absolute',
          left: '10%',
          top: 160,
          width: '80%',
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(14, 165, 233, 0.16) 0%, transparent 68%)',
        }}
      />

      {/* Technical background grid */}
      <div
        style={{
          position: 'absolute',
          inset: -64,
          transform: `translateY(${gridShiftY}px)`,
          opacity: gridOpacity,
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.075) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.075) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 88% 82% at 50% 48%, #000 45%, transparent 98%)',
          WebkitMaskImage: 'radial-gradient(ellipse 88% 82% at 50% 48%, #000 45%, transparent 98%)',
        }}
      />

      {/* Subtle corner PCB traces matching cover.jpg */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, opacity: 0.34 }}
      >
        {/* Top-right circuit cluster */}
        <g stroke={COLORS.cyanSoft} strokeWidth="1.6" fill="none">
          <path d="M 760 0 L 760 95 L 820 155 L 980 155 L 1080 255" opacity="0.55" />
          <path d="M 830 0 L 830 70 L 885 125 L 1080 125" opacity="0.4" />
          <path d="M 910 380 L 970 380 L 1030 440 L 1080 440" opacity="0.5" />
          <circle cx="820" cy="155" r="4" fill={COLORS.cyan} />
          <circle cx="910" cy="380" r="3.5" fill={COLORS.cyan} />
          {/* Bottom-left circuit cluster */}
          <path d="M 0 1420 L 95 1420 L 155 1480 L 155 1660 L 235 1740" opacity="0.5" />
          <path d="M 0 1500 L 70 1500 L 120 1550 L 120 1820" opacity="0.4" />
          <path d="M 0 1650 L 80 1650 L 160 1730 L 320 1730" opacity="0.35" />
          <circle cx="95" cy="1420" r="4" fill={COLORS.cyan} />
          <circle cx="320" cy="1730" r="3.5" fill={COLORS.cyan} />
          {/* Right edge subtle data traces */}
          <path d="M 1080 960 L 975 960 L 920 1015 L 920 1160" opacity="0.45" />
          <circle cx="920" cy="1160" r="3.5" fill={COLORS.cyan} />
        </g>
        {/* Subtle square PCB pads */}
        <g fill={COLORS.cyanSoft} opacity="0.28">
          <rect x="860" y="92" width="10" height="10" rx="2" />
          <rect x="880" y="92" width="10" height="10" rx="2" />
          <rect x="900" y="92" width="10" height="10" rx="2" />
          <rect x="70" y="1600" width="10" height="10" rx="2" />
          <rect x="90" y="1600" width="10" height="10" rx="2" />
          <rect x="110" y="1600" width="10" height="10" rx="2" />
        </g>
      </svg>

      {/* Subtle binary columns on backend side */}
      {showBinary && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.14 }}>
          {binaryColumns.map((col, idx) => {
            const y = ((frame * col.speed + col.offset) % 1400) - 220;
            const visible = tint !== 'frontend' && (tint === 'backend' || idx >= 2);
            if (!visible) return null;
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: col.left,
                  top: y,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  lineHeight: '28px',
                  letterSpacing: '0.1em',
                  color: COLORS.cyan,
                  writingMode: 'vertical-rl',
                  textShadow: `0 0 10px ${COLORS.cyan}`,
                }}
              >
                {col.chars}
              </div>
            );
          })}
        </div>
      )}

      {/* Ambient seeded floating dust motes */}
      {particles.map((p, i) => {
        const yPos = ((p.y - frame * p.speed + 1000) % 100);
        const xDrift = Math.sin(frame * 0.025 + i) * 1.4;
        const pulse = 0.72 + Math.sin(frame * 0.08 + i * 1.7) * 0.28;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${p.x + xDrift}%`,
              top: `${yPos}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: p.warm ? '#ffd1a9' : COLORS.cyan,
              boxShadow: p.warm
                ? '0 0 10px rgba(255, 146, 72, 0.85)'
                : '0 0 12px rgba(0, 240, 255, 0.9)',
              opacity: p.opacity * pulse * intensity,
            }}
          />
        );
      })}

      {/* Deep cinematic edge vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 85% 78% at 50% 48%, transparent 50%, rgba(2, 6, 18, 0.72) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
