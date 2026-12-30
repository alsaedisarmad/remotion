import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Palette, Cpu, Sparkles } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { GlassCard } from '../components/GlassCard';
import { DiagonalLightBeam } from '../components/DiagonalLightBeam';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_SANS, SAFE, SPRING_BOUNCY, SPRING_SMOOTH } from '../lib/theme';

/**
 * Scene 9: Two choice cards flip, then merge into FULL-STACK DEVELOPER
 */
export const Scene09Choice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const feF = wordRelFrame(9, 'frontend', 2.4);
  const beF = wordRelFrame(9, 'backend', 6.4);
  const mergeF = wordRelFrame(9, 'both', 8.2);

  const fePop = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_BOUNCY });
  const bePop = spring({ frame: Math.max(0, frame - Math.max(20, feF + 24)), fps, config: SPRING_BOUNCY });
  const mergeT = spring({ frame: Math.max(0, frame - mergeF), fps, config: SPRING_SMOOTH });

  const feX = interpolate(mergeT, [0, 1], [SAFE.left, 275]);
  const beX = interpolate(mergeT, [0, 1], [515, 295]);
  const cardOpacity = interpolate(mergeT, [0.4, 0.9], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint="dual" intensity={1.12} />

      <HeroTitle
        topLine="PICK YOUR"
        accentLine={frame >= mergeF ? 'FULL-STACK' : 'PATH'}
        subtitle={frame >= mergeF ? 'BOTH WORLDS. ONE BUILDER.' : 'DESIGN · LOGIC · BOTH'}
        accentVariant={frame >= mergeF ? 'green' : 'cyan'}
        top={314}
        delay={0}
      />

      {/* Left Choice Card */}
      <div
        style={{
          position: 'absolute',
          left: feX,
          top: 640,
          width: 405,
          opacity: cardOpacity * fePop,
          transform: `perspective(1200px) rotateY(${(1 - fePop) * -75}deg) scale(${frame >= feF && frame < beF ? 1.05 : 1})`,
          zIndex: 30,
        }}
      >
        <GlassCard variant="warm" style={{ padding: '36px 26px', textAlign: 'center', minHeight: 390 }}>
          <Palette size={68} color="#FFFFFF" style={{ margin: '0 auto 18px' }} />
          <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 40, color: '#FFFFFF' }}>
            Frontend
          </div>
          <div style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 24, color: '#FFE7CE', marginTop: 14, lineHeight: 1.4 }}>
            Love design &amp; instant visual results?
          </div>
        </GlassCard>
      </div>

      {/* Right Choice Card */}
      <div
        style={{
          position: 'absolute',
          left: beX,
          top: 640,
          width: 405,
          opacity: cardOpacity * bePop,
          transform: `perspective(1200px) rotateY(${(1 - bePop) * 75}deg) scale(${frame >= beF && frame < mergeF ? 1.05 : 1})`,
          zIndex: 30,
        }}
      >
        <GlassCard variant="backend" style={{ padding: '36px 26px', textAlign: 'center', minHeight: 390 }}>
          <Cpu size={68} color={COLORS.cyan} style={{ margin: '0 auto 18px' }} />
          <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 40, color: COLORS.cyan }}>
            Backend
          </div>
          <div style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 24, color: '#A5F3FC', marginTop: 14, lineHeight: 1.4 }}>
            Enjoy logic, data &amp; solving puzzles?
          </div>
        </GlassCard>
      </div>

      {/* Merged Full-Stack Hero Card */}
      {frame >= mergeF && (
        <div
          style={{
            position: 'absolute',
            left: SAFE.left + 40,
            top: 645,
            width: SAFE.width - 80,
            transform: `scale(${0.68 + mergeT * 0.32})`,
            opacity: mergeT,
            zIndex: 42,
          }}
        >
          <GlassCard
            variant="backend"
            style={{
              padding: '46px 36px',
              textAlign: 'center',
              background:
                'linear-gradient(135deg, rgba(244,85,141,0.34) 0%, rgba(124,58,237,0.36) 40%, rgba(0,240,255,0.28) 100%)',
              borderColor: COLORS.cyan,
              boxShadow: `0 28px 70px rgba(0,0,0,0.6), 0 0 60px rgba(0,240,255,0.38)`,
            }}
          >
            <Sparkles size={76} color={COLORS.greenBright} style={{ margin: '0 auto 18px' }} />
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 54,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
              }}
            >
              Full-Stack
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: 28,
                color: COLORS.cyan,
                marginTop: 10,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Master Both Worlds
            </div>
          </GlassCard>
        </div>
      )}

      {frame < mergeF + 12 && (
        <DiagonalLightBeam
          centerX={490}
          centerY={835}
          angleDeg={0}
          intensity={interpolate(frame, [mergeF, mergeF + 12], [0.85, 0], { extrapolateRight: 'clamp' })}
          thickness={0.75}
          zIndex={22}
          scaleY={0.44}
        />
      )}
    </AbsoluteFill>
  );
};
