import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Smartphone, Server, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { GlassCard } from '../components/GlassCard';
import { OrderDot } from '../components/OrderDot';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_MONO, FONT_SANS, SAFE, SPRING_BOUNCY } from '../lib/theme';

/**
 * Scene 7: The glowing Order Dot travels Frontend -> API -> Backend -> Response -> Frontend
 */
export const Scene07APIFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const apiF = wordRelFrame(7, 'api', 2.4);
  const reqF = wordRelFrame(7, 'request', 4.6);
  const resF = wordRelFrame(7, 'response', 7.8);
  const wayF = wordRelFrame(7, 'way', 10.6);

  const apiPop = spring({ frame: Math.max(0, frame - apiF), fps, config: SPRING_BOUNCY });
  const donePop = spring({ frame: Math.max(0, frame - wayF), fps, config: SPRING_BOUNCY });

  // Dot goes left -> right on "request" then right -> left on "response"
  let dotX = 210;
  let dotY = 760;
  let dotColor = COLORS.feOrange;
  let dotLabel = '';

  if (frame < reqF) {
    dotX = 205;
    dotY = 780 + Math.sin(frame * 0.1) * 8;
    dotColor = COLORS.feOrange;
  } else if (frame < resF) {
    const t = interpolate(frame, [reqF, reqF + 50], [0, 1], { extrapolateRight: 'clamp' });
    dotX = interpolate(t, [0, 1], [215, 765]);
    dotY = 730;
    dotColor = COLORS.cyan;
    dotLabel = 'POST /order';
  } else {
    const t = interpolate(frame, [resF, resF + 52], [0, 1], { extrapolateRight: 'clamp' });
    dotX = interpolate(t, [0, 1], [765, 215]);
    dotY = 855;
    dotColor = COLORS.greenBright;
    dotLabel = '200 OK';
  }

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint="dual" intensity={1.08} />

      <HeroTitle
        topLine="THE API"
        accentLine="BRIDGE"
        subtitle="REQUEST → RESPONSE"
        top={314}
        delay={0}
      />

      {/* Horizontal bridge lanes */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, zIndex: 22 }}
      >
        <defs>
          <linearGradient id="reqGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={COLORS.feOrange} />
            <stop offset="100%" stopColor={COLORS.cyan} />
          </linearGradient>
          <linearGradient id="resGrad" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor={COLORS.cyan} />
            <stop offset="100%" stopColor={COLORS.greenBright} />
          </linearGradient>
        </defs>
        <line x1="220" y1="730" x2="770" y2="730" stroke="url(#reqGrad)" strokeWidth="6" strokeDasharray="16 12" opacity="0.85" />
        <line x1="220" y1="855" x2="770" y2="855" stroke="url(#resGrad)" strokeWidth="6" strokeDasharray="16 12" opacity="0.85" />
      </svg>

      {/* Left Node: Frontend Phone */}
      <div style={{ position: 'absolute', left: SAFE.left, top: 650, width: 225, zIndex: 30 }}>
        <GlassCard variant="warm" style={{ padding: '28px 18px', textAlign: 'center' }}>
          <Smartphone size={52} color="#FFFFFF" style={{ margin: '0 auto 12px' }} />
          <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 28, color: '#FFFFFF' }}>
            Frontend
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#FFE7CE', marginTop: 6 }}>
            Your Phone
          </div>
        </GlassCard>
      </div>

      {/* Center Pill: API Gateway */}
      <div
        style={{
          position: 'absolute',
          left: 410,
          top: 735,
          transform: `scale(${0.75 + apiPop * 0.25})`,
          zIndex: 35,
        }}
      >
        <GlassCard
          variant="backend"
          style={{
            padding: '18px 34px',
            borderRadius: 99,
            borderColor: COLORS.cyan,
            boxShadow: `0 0 42px rgba(0,240,255,0.48)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 900,
              fontSize: 34,
              color: COLORS.cyan,
              textShadow: `0 0 16px ${COLORS.cyan}`,
            }}
          >
            API
          </span>
        </GlassCard>
      </div>

      {/* Right Node: Backend Server */}
      <div style={{ position: 'absolute', left: 700, top: 650, width: 225, zIndex: 30 }}>
        <GlassCard variant="backend" style={{ padding: '28px 18px', textAlign: 'center' }}>
          <Server size={52} color={COLORS.cyan} style={{ margin: '0 auto 12px' }} />
          <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 28, color: COLORS.cyan }}>
            Backend
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#A5F3FC', marginTop: 6 }}>
            Server + DB
          </div>
        </GlassCard>
      </div>

      {/* Direction labels */}
      <div
        style={{
          position: 'absolute',
          left: 335,
          top: 660,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontFamily: FONT_MONO,
          fontWeight: 700,
          fontSize: 22,
          color: COLORS.cyanSoft,
        }}
      >
        <span>REQUEST</span>
        <ArrowRight size={24} color={COLORS.cyan} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 325,
          top: 892,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontFamily: FONT_MONO,
          fontWeight: 700,
          fontSize: 22,
          color: COLORS.greenBright,
        }}
      >
        <ArrowLeft size={24} color={COLORS.greenBright} />
        <span>RESPONSE</span>
      </div>

      {/* Final confirmation card */}
      {frame >= wayF - 6 && (
        <div
          style={{
            position: 'absolute',
            left: SAFE.left + 30,
            top: 1020,
            width: SAFE.width - 60,
            transform: `translateY(${(1 - donePop) * 50}px) scale(${0.86 + donePop * 0.14})`,
            opacity: donePop,
            zIndex: 42,
          }}
        >
          <GlassCard
            variant="success"
            style={{
              padding: '26px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
            }}
          >
            <CheckCircle2 size={54} color={COLORS.greenBright} />
            <div>
              <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 34, color: '#FFFFFF' }}>
                Your food is on the way!
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: COLORS.greenBright, marginTop: 4 }}>
                Order #4821 · Verified · 18 mins
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      <OrderDot
        x={dotX}
        y={dotY}
        size={24}
        color={dotColor}
        label={dotLabel || undefined}
        trail={[
          { x: dotX - (frame < resF ? 22 : -22), y: dotY },
          { x: dotX - (frame < resF ? 42 : -42), y: dotY },
        ]}
      />
    </AbsoluteFill>
  );
};
