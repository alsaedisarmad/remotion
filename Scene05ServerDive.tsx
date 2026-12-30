import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ShieldCheck, DollarSign, CreditCard, Flame } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { Phone3D } from '../components/Phone3D';
import { GlassCard } from '../components/GlassCard';
import { MiniRack } from '../components/ServerRackPanel';
import { DiagonalLightBeam } from '../components/DiagonalLightBeam';
import { OrderDot } from '../components/OrderDot';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_MONO, FONT_SANS, SAFE, SPRING_BOUNCY, SPRING_SMOOTH } from '../lib/theme';

/**
 * Scene 5: Camera dives behind the screen into dark cyan server racks + tasks + languages
 */
export const Scene05ServerDive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const serverF = wordRelFrame(5, 'server', 2.4);
  const authF = wordRelFrame(5, 'checks', 5.2);
  const priceF = wordRelFrame(5, 'price', 6.8);
  const payF = wordRelFrame(5, 'payment', 8.2);
  const cookF = wordRelFrame(5, 'cooking', 10.0);
  const langF = wordRelFrame(5, 'python', 13.5);

  const dive = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_SMOOTH });
  const zoomOut = interpolate(frame, [0, serverF], [1.18, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const steps = [
    { label: 'Checks who you are', start: authF, icon: ShieldCheck, color: COLORS.cyan },
    { label: 'Confirms the price', start: priceF, icon: DollarSign, color: COLORS.greenBright },
    { label: 'Processes payment', start: payF, icon: CreditCard, color: COLORS.cyanSoft },
    { label: 'Starts kitchen order', start: cookF, icon: Flame, color: COLORS.feOrange },
  ];

  const langs = ['Python', 'JavaScript', 'Java', 'PHP'];
  const dotY = interpolate(frame, [0, authF, cookF], [540, 740, 1020], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', transform: `scale(${zoomOut})` }}>
      <CyberBackdrop tint="backend" intensity={1.15} showBinary />

      <HeroTitle
        topLine="INSIDE THE"
        accentLine="BACKEND"
        subtitle="YOU SEE NONE OF THIS"
        top={314}
        delay={0}
      />

      {/* Glowing diagonal cyan beam transition sweep at entrance */}
      {frame < 34 && (
        <DiagonalLightBeam
          centerX={interpolate(frame, [0, 34], [-100, 1280])}
          centerY={960}
          angleDeg={20}
          intensity={1.3}
          thickness={1.8}
        />
      )}

      {/* Server racks flanking background */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: 620,
          display: 'flex',
          gap: 14,
          opacity: 0.92 * dive,
          transform: `translateY(${(1 - dive) * 60}px)`,
          zIndex: 22,
        }}
      >
        <MiniRack idx={0} width={116} />
        <MiniRack idx={1} width={116} />
      </div>

      {/* Tilted dark backend 3D phone tucked softly on left below racks */}
      <Phone3D
        mode="backend"
        rotation={[-0.12, 0.34, -0.22]}
        position={[-1.08, -0.62, -0.4]}
        scale={0.70}
      />

      {/* Backend verification checklist pipeline */}
      <div
        style={{
          position: 'absolute',
          left: 345,
          top: 620,
          width: 572,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          zIndex: 38,
        }}
      >
        {steps.map((s) => {
          const p = spring({ frame: Math.max(0, frame - s.start), fps, config: SPRING_BOUNCY });
          const Icon = s.icon;
          const visible = frame >= s.start - 4;
          return (
            <div
              key={s.label}
              style={{
                transform: `translateX(${(1 - p) * 90}px)`,
                opacity: visible ? Math.max(0.2, p) : 0.16,
              }}
            >
              <GlassCard
                variant="backend"
                style={{
                  padding: '18px 22px',
                  borderColor: visible ? s.color : 'rgba(0,240,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 15,
                    background: `${s.color}22`,
                    border: `1.5px solid ${s.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={26} color={s.color} />
                </div>
                <span style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 27, color: '#FFFFFF' }}>
                  {s.label}
                </span>
              </GlassCard>
            </div>
          );
        })}
      </div>

      {/* Backend languages badge row */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: 1095,
          width: SAFE.width,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 16,
          zIndex: 40,
        }}
      >
        {langs.map((lang, i) => {
          const p = spring({
            frame: Math.max(0, frame - (langF + i * 8)),
            fps,
            config: SPRING_BOUNCY,
          });
          if (frame < langF + i * 8 - 4) return null;
          return (
            <GlassCard
              key={lang}
              variant="backend"
              style={{
                padding: '14px 28px',
                borderRadius: 99,
                transform: `scale(${0.7 + p * 0.3})`,
                opacity: p,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontWeight: 800,
                  fontSize: 26,
                  color: COLORS.cyan,
                  textShadow: `0 0 12px ${COLORS.cyan}`,
                }}
              >
                {lang}
              </span>
            </GlassCard>
          );
        })}
      </div>

      <OrderDot x={312} y={dotY} size={20} color={COLORS.cyan} />
    </AbsoluteFill>
  );
};
