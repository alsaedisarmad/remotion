import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS } from '../lib/theme';

interface OrderDotProps {
  x: number;
  y: number;
  size?: number;
  color?: string;
  label?: string;
  trail?: Array<{ x: number; y: number }>;
}

/**
 * The persistent glowing "order" dot that travels through the entire story.
 */
export const OrderDot: React.FC<OrderDotProps> = ({
  x,
  y,
  size = 24,
  color = COLORS.cyan,
  label,
  trail = [],
}) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.25) * 0.16;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 65 }}>
      {/* Soft motion trail */}
      {trail.map((pt, i) => {
        const frac = (i + 1) / (trail.length + 1);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: pt.x - (size * frac) / 2,
              top: pt.y - (size * frac) / 2,
              width: size * frac,
              height: size * frac,
              borderRadius: '50%',
              background: color,
              opacity: frac * 0.36,
              filter: 'blur(3px)',
            }}
          />
        );
      })}

      {/* Outer atmospheric glow */}
      <div
        style={{
          position: 'absolute',
          left: x - size * 2.1,
          top: y - size * 2.1,
          width: size * 4.2,
          height: size * 4.2,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color}AA 0%, ${color}33 42%, transparent 72%)`,
          transform: `scale(${pulse})`,
        }}
      />

      {/* Crisp bright core */}
      <div
        style={{
          position: 'absolute',
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          borderRadius: '50%',
          background: `radial-gradient(circle, #FFFFFF 0%, ${color} 68%)`,
          boxShadow: `0 0 18px ${color}, 0 0 36px ${color}`,
        }}
      />

      {label && (
        <div
          style={{
            position: 'absolute',
            left: x + size * 0.9,
            top: y - 16,
            padding: '4px 12px',
            borderRadius: 99,
            background: 'rgba(3, 10, 28, 0.85)',
            border: `1px solid ${color}`,
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '0.06em',
            whiteSpace: 'nowrap',
            boxShadow: `0 0 14px ${color}66`,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
