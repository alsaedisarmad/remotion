import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Eye, Hand, Server, UtensilsCrossed, ChefHat } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { GlassCard } from '../components/GlassCard';
import { DiagonalLightBeam } from '../components/DiagonalLightBeam';
import { OrderDot } from '../components/OrderDot';
import { MiniRack } from '../components/ServerRackPanel';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_SANS, SAFE, SPRING_SNAPPY, SPRING_SMOOTH } from '../lib/theme';

/**
 * Scene 2: Screen splits in two — Dining Room (Frontend) vs Kitchen (Backend)
 */
export const Scene02TwoSides: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const feFrame = wordRelFrame(2, 'frontend', 2.0);
  const beFrame = wordRelFrame(2, 'backend', 4.8);
  const restFrame = wordRelFrame(2, 'restaurant', 7.4);

  const feEnter = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SMOOTH });
  const beEnter = spring({ frame: Math.max(0, frame - Math.max(18, beFrame - 12)), fps, config: SPRING_SMOOTH });
  const restEnter = spring({ frame: Math.max(0, frame - restFrame), fps, config: SPRING_SNAPPY });

  const splitSlide = spring({ frame, fps, config: SPRING_SMOOTH });
  const feActive = frame >= feFrame && frame < beFrame;
  const beActive = frame >= beFrame && frame < restFrame;

  const dotT = interpolate(frame, [0, 320], [0, 1], { extrapolateRight: 'clamp' });
  const dotX = 240 + Math.sin(dotT * Math.PI * 2) * 260 + 230;
  const dotY = 890 + Math.cos(dotT * Math.PI * 2) * 35;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint="dual" intensity={1.0} />

      <HeroTitle
        topLine="TWO"
        accentLine="SIDES"
        subtitle="EVERY APP HAS BOTH"
        top={314}
        delay={0}
      />

      {/* Left card: FRONTEND */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: 600,
          width: 392,
          transform: `translateX(${(1 - feEnter) * -120}px) scale(${feActive ? 1.04 : 1})`,
          transition: 'none',
          zIndex: 25,
        }}
      >
        <GlassCard
          variant="warm"
          style={{
            padding: '28px 24px',
            minHeight: 380,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderColor: feActive ? '#FFFFFF' : 'rgba(255,224,194,0.48)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  background: 'rgba(255,255,255,0.26)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Eye size={26} color="#FFFFFF" />
              </div>
              <Hand size={24} color="#FFE7CE" />
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 38,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
              }}
            >
              FRONTEND
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 600,
                fontSize: 22,
                color: 'rgba(255,255,255,0.88)',
                marginTop: 8,
                lineHeight: 1.35,
              }}
            >
              Everything you see &amp; touch
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: '12px 14px',
              borderRadius: 18,
              background: 'rgba(255,255,255,0.22)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: 20,
              color: '#FFFFFF',
            }}
          >
            <span style={{ opacity: 0.9 }}>UI · Design · Touch</span>
          </div>
        </GlassCard>
      </div>

      {/* Right card: BACKEND */}
      <div
        style={{
          position: 'absolute',
          left: 530,
          top: 600,
          width: 392,
          transform: `translateX(${(1 - beEnter) * 120}px) scale(${beActive ? 1.04 : 1})`,
          zIndex: 25,
        }}
      >
        <GlassCard
          variant="backend"
          style={{
            padding: '28px 24px',
            minHeight: 380,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderColor: beActive ? COLORS.cyan : 'rgba(0,240,255,0.45)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  background: 'rgba(0,240,255,0.16)',
                  border: '1px solid rgba(0,240,255,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Server size={26} color={COLORS.cyan} />
              </div>
              <MiniRack idx={2} width={86} />
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 38,
                color: COLORS.cyan,
                letterSpacing: '-0.02em',
                textShadow: `0 0 18px rgba(0,240,255,0.45)`,
              }}
            >
              BACKEND
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 600,
                fontSize: 22,
                color: 'rgba(226,232,240,0.9)',
                marginTop: 8,
                lineHeight: 1.35,
              }}
            >
              Working behind the scenes
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: '12px 14px',
              borderRadius: 18,
              background: 'rgba(0,240,255,0.12)',
              border: '1px solid rgba(0,240,255,0.28)',
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: 20,
              color: COLORS.cyanSoft,
            }}
          >
            Servers · Logic · Data
          </div>
        </GlassCard>
      </div>

      {/* Diagonal dividing light beam slicing cleanly behind cards */}
      <DiagonalLightBeam
        centerX={493}
        centerY={830}
        angleDeg={8 * splitSlide}
        intensity={0.95}
        thickness={0.8}
        crackle={0.55}
        zIndex={18}
        scaleY={0.58}
      />

      {/* Restaurant analogy strip pops in on cue */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: 1030,
          width: SAFE.width,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
          transform: `translateY(${(1 - restEnter) * 56}px) scale(${0.92 + restEnter * 0.08})`,
          opacity: restEnter,
          zIndex: 35,
        }}
      >
        <GlassCard
          variant="warm"
          style={{ padding: '22px 20px', display: 'flex', alignItems: 'center', gap: 16 }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              background: 'rgba(255,255,255,0.24)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <UtensilsCrossed size={30} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 26, color: '#FFFFFF' }}>
              Dining Room
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 18, color: '#FFE7CE' }}>
              = Frontend
            </div>
          </div>
        </GlassCard>

        <GlassCard
          variant="backend"
          style={{ padding: '22px 20px', display: 'flex', alignItems: 'center', gap: 16 }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              background: 'rgba(0,240,255,0.16)',
              border: '1px solid rgba(0,240,255,0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ChefHat size={30} color={COLORS.cyan} />
          </div>
          <div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 26, color: COLORS.cyan }}>
              The Kitchen
            </div>
            <div style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 18, color: '#A5F3FC' }}>
              = Backend
            </div>
          </div>
        </GlassCard>
      </div>

      <OrderDot x={dotX} y={dotY} size={18} color={dotX < 490 ? COLORS.feOrange : COLORS.cyan} />
    </AbsoluteFill>
  );
};
