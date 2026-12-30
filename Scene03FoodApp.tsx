import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Check } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { Phone3D } from '../components/Phone3D';
import { FloatingFoodCards } from '../components/FloatingFoodCards';
import { GlassCard } from '../components/GlassCard';
import { OrderDot } from '../components/OrderDot';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_SANS, SAFE, SPRING_BOUNCY, SPRING_SMOOTH } from '../lib/theme';

/**
 * Scene 3: Food app UI assembles piece by piece on the warm 3D frontend phone
 */
export const Scene03FoodApp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const photoF = wordRelFrame(3, 'photos', 2.2);
  const menuF = wordRelFrame(3, 'menu', 3.0);
  const btnF = wordRelFrame(3, 'buttons', 4.0);
  const colorF = wordRelFrame(3, 'colors', 4.9);
  const cartF = wordRelFrame(3, 'cart', 7.4);

  const cardsProgress = spring({
    frame: Math.max(0, frame - Math.min(18, photoF - 10)),
    fps,
    config: SPRING_BOUNCY,
  });

  const phoneIn = spring({ frame, fps, config: SPRING_SMOOTH });
  const cartPop = spring({ frame: Math.max(0, frame - cartF), fps, config: SPRING_BOUNCY });

  const tags = [
    { label: 'Photos', start: photoF, y: 610 },
    { label: 'Menu', start: menuF, y: 695 },
    { label: 'Buttons', start: btnF, y: 780 },
    { label: 'Colors', start: colorF, y: 865 },
  ];

  // Order dot drops into cart button when spoken
  const dotY = interpolate(frame, [0, cartF, cartF + 30], [790, 1185, 1160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dotX = interpolate(frame, [0, cartF, cartF + 30], [340, 315, 650], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint="frontend" intensity={1.08} showBinary={false} />

      <HeroTitle
        topLine="FRONTEND"
        accentLine="IN ACTION"
        subtitle="RUNS ON YOUR DEVICE"
        accentVariant="warm"
        top={314}
        delay={0}
      />

      {/* Warm Frontend 3D Phone */}
      <Phone3D
        mode="frontend"
        rotation={[-0.12, 0.24 - (1 - phoneIn) * 0.45, -0.18]}
        position={[-0.08, -0.08, 0]}
        scale={0.98 + phoneIn * 0.06}
        tapPulse={frame >= cartF && frame < cartF + 24 ? 1 - (frame - cartF) / 24 : 0}
      />

      {/* Assembling UI Cards */}
      <FloatingFoodCards progress={cardsProgress} spread={1.04} offsetY={26} />

      {/* Checklist badges popping in synced to voiceover words */}
      <div style={{ position: 'absolute', left: 595, top: 0, width: 320, zIndex: 42 }}>
        {tags.map((t, i) => {
          const p = spring({ frame: Math.max(0, frame - t.start), fps, config: SPRING_BOUNCY });
          if (frame < t.start - 2) return null;
          return (
            <div
              key={t.label}
              style={{
                position: 'absolute',
                left: 0,
                top: t.y,
                transform: `translateX(${(1 - p) * 65}px) scale(${0.75 + p * 0.25})`,
                opacity: p,
              }}
            >
              <GlassCard
                variant="warm"
                style={{
                  padding: '12px 22px',
                  borderRadius: 99,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: COLORS.white,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Check size={18} color={COLORS.feCoral} strokeWidth={3.2} />
                </div>
                <span style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 26, color: '#FFFFFF' }}>
                  {t.label}
                </span>
              </GlassCard>
            </div>
          );
        })}
      </div>

      {/* Cart confirmation toast */}
      {frame >= cartF && (
        <div
          style={{
            position: 'absolute',
            left: SAFE.left + 490,
            top: 970,
            transform: `scale(${0.7 + cartPop * 0.3})`,
            opacity: cartPop,
            zIndex: 48,
          }}
        >
          <GlassCard variant="success" style={{ padding: '16px 22px', borderRadius: 22 }}>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 24, color: COLORS.greenBright }}>
              +1 Added to Cart
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 17, color: '#D1FAE5', marginTop: 2 }}>
              60fps smooth animation
            </div>
          </GlassCard>
        </div>
      )}

      <OrderDot x={dotX} y={dotY} size={20} color={COLORS.feOrange} />
    </AbsoluteFill>
  );
};
