import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS } from '../lib/theme';
import { GlassCard } from './GlassCard';

interface ServerRackPanelProps {
  /** Reveal progress 0..1 */
  progress?: number;
  offsetX?: number;
  offsetY?: number;
  showNodes?: boolean;
}

const MiniRack: React.FC<{ idx: number; width?: number }> = ({ idx, width = 108 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width,
        padding: '10px 8px',
        borderRadius: 12,
        background: 'linear-gradient(180deg, rgba(6,28,62,0.95) 0%, rgba(3,12,30,0.98) 100%)',
        border: '1.5px solid rgba(0, 240, 255, 0.55)',
        boxShadow: '0 0 22px rgba(0, 240, 255, 0.22), inset 0 1px 0 rgba(0, 240, 255, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      {[0, 1, 2, 3, 4].map((slot) => {
        const blinkA = Math.sin(frame * 0.28 + idx * 1.9 + slot * 1.3) > 0;
        const blinkB = Math.cos(frame * 0.34 + idx * 2.4 + slot * 0.8) > 0;
        return (
          <div
            key={slot}
            style={{
              height: 18,
              borderRadius: 4,
              background: 'rgba(14, 165, 233, 0.16)',
              border: '1px solid rgba(0,240,255,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 6px',
            }}
          >
            <div style={{ display: 'flex', gap: 4 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: blinkA ? COLORS.cyan : 'rgba(0,240,255,0.18)',
                  boxShadow: blinkA ? `0 0 8px ${COLORS.cyan}` : 'none',
                }}
              />
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: blinkB ? COLORS.greenBright : 'rgba(52,211,153,0.18)',
                  boxShadow: blinkB ? `0 0 8px ${COLORS.greenBright}` : 'none',
                }}
              />
            </div>
            <div style={{ width: 32, height: 4, borderRadius: 2, background: 'rgba(0,240,255,0.42)' }} />
          </div>
        );
      })}
    </div>
  );
};

export const ServerRackPanel: React.FC<ServerRackPanelProps> = ({
  progress = 1,
  offsetX = 0,
  offsetY = 0,
  showNodes = true,
}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.045) * 6;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate(${offsetX}px, ${offsetY}px)`,
        pointerEvents: 'none',
        zIndex: 34,
        opacity: Math.min(1, progress * 1.15),
      }}
    >
      {/* Floating SQL & API Nodes on the right edge matching cover.jpg */}
      {showNodes && (
        <>
          {/* Circuit connecting lines SVG */}
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: 'absolute', inset: 0, opacity: 0.72 * progress }}
          >
            <g stroke={COLORS.cyan} strokeWidth="2.2" fill="none">
              <path d="M 690 885 L 760 885 L 795 835 L 820 835" />
              <path d="M 690 960 L 765 960 L 795 1015 L 820 1015" />
              <path d="M 650 1080 L 710 1080 L 710 1165 L 735 1165" />
            </g>
            <circle cx="820" cy="835" r="5" fill={COLORS.cyan} />
            <circle cx="820" cy="1015" r="5" fill={COLORS.cyan} />
            <circle cx="735" cy="1165" r="5" fill={COLORS.cyan} />
            {/* Moving signal pulse dots */}
            <circle
              cx={690 + ((frame * 3) % 120)}
              cy={885 - Math.max(0, ((frame * 3) % 120) - 70) * 0.9}
              r="5"
              fill="#FFFFFF"
              style={{ filter: `drop-shadow(0 0 8px ${COLORS.cyan})` }}
            />
          </svg>

          {/* SQL Table Node 1 */}
          <div
            style={{
              position: 'absolute',
              left: 792 + (1 - progress) * 90,
              top: 760 + drift,
              transform: `rotateZ(-10deg) scale(${0.8 + progress * 0.2})`,
            }}
          >
            <GlassCard variant="backend" style={{ width: 132, padding: 10, borderRadius: 14 }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: 13,
                  color: COLORS.cyan,
                  marginBottom: 6,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>SQL</span>
                <span style={{ opacity: 0.7 }}>orders</span>
              </div>
              {[0, 1, 2].map((r) => (
                <div
                  key={r}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    gap: 4,
                    marginBottom: 4,
                  }}
                >
                  <div style={{ height: 6, borderRadius: 2, background: 'rgba(0,240,255,0.55)' }} />
                  <div style={{ height: 6, borderRadius: 2, background: 'rgba(56,189,248,0.32)' }} />
                  <div style={{ height: 6, borderRadius: 2, background: 'rgba(56,189,248,0.22)' }} />
                </div>
              ))}
            </GlassCard>
          </div>

          {/* SQL Table Node 2 */}
          <div
            style={{
              position: 'absolute',
              left: 785 + (1 - progress) * 110,
              top: 960 - drift * 0.85,
              transform: `rotateZ(-12deg) scale(${0.8 + progress * 0.2})`,
            }}
          >
            <GlassCard variant="backend" style={{ width: 132, padding: 10, borderRadius: 14 }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontWeight: 700,
                  fontSize: 13,
                  color: COLORS.cyan,
                  marginBottom: 6,
                }}
              >
                SQL · users
              </div>
              {[0, 1, 2].map((r) => (
                <div
                  key={r}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.2fr',
                    gap: 5,
                    marginBottom: 4,
                  }}
                >
                  <div style={{ height: 6, borderRadius: 2, background: 'rgba(52,211,153,0.55)' }} />
                  <div style={{ height: 6, borderRadius: 2, background: 'rgba(0,240,255,0.28)' }} />
                </div>
              ))}
            </GlassCard>
          </div>

          {/* API Badge */}
          <div
            style={{
              position: 'absolute',
              left: 722 + (1 - progress) * 80,
              top: 1138 + drift * 0.6,
              transform: `rotateZ(-10deg) scale(${0.82 + progress * 0.18})`,
            }}
          >
            <GlassCard
              variant="backend"
              style={{
                padding: '9px 18px',
                borderRadius: 14,
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 20,
                color: COLORS.cyan,
                letterSpacing: '0.08em',
                textShadow: `0 0 12px ${COLORS.cyan}`,
              }}
            >
              API
            </GlassCard>
          </div>
        </>
      )}

      {/* Subtle mini floating rack cluster */}
      <div
        style={{
          position: 'absolute',
          left: 615 + (1 - progress) * 70,
          top: 865 - drift * 0.4,
          display: 'none',
        }}
      >
        <MiniRack idx={0} />
      </div>
    </div>
  );
};

export { MiniRack };
