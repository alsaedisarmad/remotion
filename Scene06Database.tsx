import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Database, User, MapPin, Utensils, Receipt } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { GlassCard } from '../components/GlassCard';
import { OrderDot } from '../components/OrderDot';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_MONO, FONT_SANS, SAFE, SPRING_BOUNCY, SPRING_SMOOTH } from '../lib/theme';

/**
 * Scene 6: Data cards snap into structured SQL database tables
 */
export const Scene06Database: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const accF = wordRelFrame(6, 'account', 3.4);
  const addrF = wordRelFrame(6, 'address', 4.6);
  const menuF = wordRelFrame(6, 'menu', 5.6);
  const orderF = wordRelFrame(6, 'order', 6.8);

  const tables = [
    { name: 'users', label: 'Your Account', sample: 'id · name · email', start: accF, icon: User, color: COLORS.cyan },
    { name: 'addresses', label: 'Your Address', sample: 'street · city · gps', start: addrF, icon: MapPin, color: COLORS.greenBright },
    { name: 'menu', label: 'The Menu', sample: 'burger · $12 · stock', start: menuF, icon: Utensils, color: COLORS.feOrange },
    { name: 'orders', label: 'Every Order', sample: '#4821 · paid · live', start: orderF, icon: Receipt, color: COLORS.feCoral },
  ];

  const dbIn = spring({ frame, fps, config: SPRING_SMOOTH });
  const dotY = interpolate(frame, [0, accF, orderF], [520, 680, 1110], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint="backend" intensity={1.1} showBinary />

      <HeroTitle
        topLine="THE"
        accentLine="DATABASE"
        subtitle="THE BACKEND'S MEMORY"
        top={314}
        delay={0}
      />

      {/* Glowing central DB header pill */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: 602,
          width: SAFE.width,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${0.8 + dbIn * 0.2})`,
          zIndex: 35,
        }}
      >
        <GlassCard
          variant="backend"
          style={{
            padding: '14px 32px',
            borderRadius: 99,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <Database size={32} color={COLORS.cyan} />
          <span style={{ fontFamily: FONT_MONO, fontWeight: 800, fontSize: 28, color: COLORS.cyan }}>
            POSTGRESQL · LIVE
          </span>
        </GlassCard>
      </div>

      {/* 2x2 SQL Tables snapping in on exact Whisper word triggers */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: 698,
          width: SAFE.width,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
          zIndex: 36,
        }}
      >
        {tables.map((t, i) => {
          const p = spring({ frame: Math.max(0, frame - t.start), fps, config: SPRING_BOUNCY });
          const active = frame >= t.start - 2;
          const Icon = t.icon;
          const slideX = i % 2 === 0 ? -70 : 70;
          return (
            <div
              key={t.name}
              style={{
                transform: `translate(${(1 - p) * slideX}px, ${(1 - p) * 35}px) scale(${0.82 + p * 0.18})`,
                opacity: active ? Math.max(0.25, p) : 0.18,
              }}
            >
              <GlassCard
                variant="backend"
                style={{
                  padding: '22px 20px',
                  borderColor: active ? t.color : 'rgba(0,240,255,0.2)',
                  boxShadow: active
                    ? `0 20px 50px rgba(0,0,0,0.55), 0 0 30px ${t.color}38`
                    : 'none',
                  minHeight: 255,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: `${t.color}22`,
                        border: `1.5px solid ${t.color}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={24} color={t.color} />
                    </div>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontWeight: 700,
                        fontSize: 16,
                        color: t.color,
                        background: `${t.color}18`,
                        padding: '4px 10px',
                        borderRadius: 8,
                      }}
                    >
                      SQL
                    </span>
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontWeight: 800, fontSize: 28, color: '#FFFFFF' }}>
                    {t.name}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 19, color: 'rgba(226,232,240,0.78)', marginTop: 4 }}>
                    {t.label}
                  </div>
                </div>

                {/* Fake glowing table rows */}
                <div
                  style={{
                    marginTop: 16,
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'rgba(0, 12, 32, 0.72)',
                    border: '1px solid rgba(0,240,255,0.2)',
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    color: COLORS.cyanSoft,
                  }}
                >
                  {t.sample}
                </div>
              </GlassCard>
            </div>
          );
        })}
      </div>

      <OrderDot x={496} y={dotY} size={18} color={COLORS.cyan} />
    </AbsoluteFill>
  );
};
