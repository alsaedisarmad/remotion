import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_SANS, SAFE, SPRING_SNAPPY } from '../lib/theme';

interface HeroTitleProps {
  topLine: string;
  accentLine: string;
  subtitle?: string;
  delay?: number;
  top?: number;
  scale?: number;
  accentVariant?: 'cyan' | 'warm' | 'green' | 'red';
  align?: 'center' | 'left';
}

export const HeroTitle: React.FC<HeroTitleProps> = ({
  topLine,
  accentLine,
  subtitle,
  delay = 0,
  top = SAFE.top + 8,
  scale = 1,
  accentVariant = 'cyan',
  align = 'center',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING_SNAPPY,
  });
  const p2 = spring({
    frame: Math.max(0, frame - delay - 4),
    fps,
    config: SPRING_SNAPPY,
  });
  const p3 = interpolate(frame - delay - 10, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const gradients = {
    cyan: 'linear-gradient(180deg, #56FFFF 0%, #00E5FF 42%, #2563EB 100%)',
    warm: 'linear-gradient(180deg, #FFD27D 0%, #FF8A4C 45%, #EC4899 100%)',
    green: 'linear-gradient(180deg, #A7F3D0 0%, #34D399 45%, #059669 100%)',
    red: 'linear-gradient(180deg, #FECACA 0%, #F87171 45%, #DC2626 100%)',
  };

  const glows = {
    cyan: 'drop-shadow(0 0 26px rgba(0, 240, 255, 0.58)) drop-shadow(0 6px 24px rgba(37, 99, 235, 0.45))',
    warm: 'drop-shadow(0 0 24px rgba(255, 138, 76, 0.52)) drop-shadow(0 6px 22px rgba(236, 72, 153, 0.4))',
    green: 'drop-shadow(0 0 24px rgba(52, 211, 153, 0.55))',
    red: 'drop-shadow(0 0 24px rgba(239, 68, 68, 0.58))',
  };

  const subColor =
    accentVariant === 'warm'
      ? '#FFD7BA'
      : accentVariant === 'red'
        ? '#FCA5A5'
        : accentVariant === 'green'
          ? '#A7F3D0'
          : '#A5F3FC';

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: align === 'left' ? SAFE.left : SAFE.left,
        width: align === 'left' ? SAFE.width : SAFE.width,
        textAlign: align,
        transform: `scale(${scale})`,
        transformOrigin: align === 'left' ? 'left top' : 'center top',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 900,
          fontSize: topLine.length > 10 ? 86 : 106,
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          color: COLORS.white,
          textTransform: 'uppercase',
          textShadow: '0 8px 34px rgba(0, 0, 0, 0.65), 0 0 28px rgba(255,255,255,0.22)',
          opacity: interpolate(p1, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
          transform: `translateY(${(1 - p1) * -36}px) scale(${0.92 + p1 * 0.08})`,
        }}
      >
        {topLine}
      </div>

      <div
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 900,
          fontSize: accentLine.length > 11 ? 78 : 96,
          lineHeight: 0.98,
          letterSpacing: '-0.025em',
          textTransform: 'uppercase',
          backgroundImage: gradients[accentVariant],
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          filter: glows[accentVariant],
          opacity: interpolate(p2, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
          transform: `translateY(${(1 - p2) * 34}px) scale(${0.94 + p2 * 0.06})`,
          marginTop: 4,
        }}
      >
        {accentLine}
      </div>

      {subtitle && (
        <div
          style={{
            marginTop: 14,
            fontFamily: FONT_SANS,
            fontWeight: 700,
            fontSize: 30,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: subColor,
            textShadow: `0 0 18px rgba(0, 240, 255, 0.45)`,
            opacity: p3,
            transform: `translateY(${(1 - p3) * 14}px)`,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
