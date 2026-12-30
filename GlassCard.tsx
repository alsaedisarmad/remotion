import React from 'react';
import { COLORS } from '../lib/theme';

interface GlassCardProps {
  children: React.ReactNode;
  variant?: 'warm' | 'frosted' | 'backend' | 'danger' | 'success' | 'purple';
  style?: React.CSSProperties;
  glow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'frosted',
  style,
  glow = true,
}) => {
  const stylesByVariant: Record<NonNullable<GlassCardProps['variant']>, React.CSSProperties> = {
    warm: {
      background:
        'linear-gradient(145deg, rgba(255, 168, 98, 0.36) 0%, rgba(244, 85, 141, 0.32) 55%, rgba(124, 58, 237, 0.34) 100%)',
      border: '1.5px solid rgba(255, 224, 194, 0.48)',
      boxShadow: glow
        ? '0 24px 60px rgba(10, 4, 28, 0.55), 0 0 38px rgba(244, 85, 141, 0.25), inset 0 1px 0 rgba(255,255,255,0.45)'
        : '0 20px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.35)',
    },
    purple: {
      background:
        'linear-gradient(135deg, rgba(124, 58, 237, 0.58) 0%, rgba(88, 28, 135, 0.62) 100%)',
      border: '1.5px solid rgba(216, 180, 254, 0.42)',
      boxShadow: glow
        ? '0 18px 44px rgba(12, 4, 30, 0.5), 0 0 28px rgba(168, 85, 247, 0.32), inset 0 1px 0 rgba(255,255,255,0.32)'
        : '0 14px 32px rgba(0,0,0,0.4)',
    },
    frosted: {
      background: 'linear-gradient(145deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 100%)',
      border: '1.5px solid rgba(255,255,255,0.34)',
      boxShadow:
        '0 22px 54px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.4)',
    },
    backend: {
      background:
        'linear-gradient(155deg, rgba(10, 28, 62, 0.88) 0%, rgba(4, 14, 34, 0.94) 100%)',
      border: `1.5px solid rgba(0, 240, 255, 0.46)`,
      boxShadow: glow
        ? `0 22px 60px rgba(0, 0, 0, 0.62), 0 0 34px rgba(0, 240, 255, 0.22), inset 0 1px 0 rgba(0, 240, 255, 0.28)`
        : '0 18px 44px rgba(0, 0, 0, 0.55)',
    },
    danger: {
      background:
        'linear-gradient(150deg, rgba(127, 29, 29, 0.72) 0%, rgba(45, 10, 18, 0.90) 100%)',
      border: `1.5px solid rgba(248, 113, 113, 0.62)`,
      boxShadow: glow
        ? `0 22px 55px rgba(0, 0, 0, 0.6), 0 0 36px rgba(239, 68, 68, 0.34), inset 0 1px 0 rgba(254, 202, 202, 0.35)`
        : '0 18px 44px rgba(0,0,0,0.55)',
    },
    success: {
      background:
        'linear-gradient(150deg, rgba(6, 78, 59, 0.74) 0%, rgba(4, 32, 30, 0.92) 100%)',
      border: `1.5px solid rgba(52, 211, 153, 0.6)`,
      boxShadow: glow
        ? `0 22px 55px rgba(0, 0, 0, 0.58), 0 0 34px ${COLORS.green}55, inset 0 1px 0 rgba(167, 243, 208, 0.35)`
        : '0 18px 44px rgba(0,0,0,0.55)',
    },
  };

  return (
    <div
      style={{
        borderRadius: 28,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        ...stylesByVariant[variant],
        ...style,
      }}
    >
      {children}
    </div>
  );
};
