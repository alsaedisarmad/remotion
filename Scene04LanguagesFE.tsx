import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Layers, Palette, Zap, Atom } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { Phone3D } from '../components/Phone3D';
import { GlassCard } from '../components/GlassCard';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_MONO, FONT_SANS, SAFE, SPRING_BOUNCY, SPRING_SMOOTH } from '../lib/theme';

/**
 * Scene 4: Wireframe (HTML) -> Colors (CSS) -> Interaction (JS) -> React badge
 */
export const Scene04LanguagesFE: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const htmlF = wordRelFrame(4, 'html', 2.8);
  const cssF = wordRelFrame(4, 'css', 6.0);
  const jsF = wordRelFrame(4, 'javascript', 9.2);
  const reactF = wordRelFrame(4, 'react', 14.0);

  const stage = frame < cssF ? 'html' : frame < jsF ? 'css' : frame < reactF ? 'js' : 'react';

  const cards = [
    {
      id: 'html',
      start: htmlF,
      title: 'HTML',
      desc: 'Structure · Walls',
      color: '#F97316',
      icon: Layers,
    },
    {
      id: 'css',
      start: cssF,
      title: 'CSS',
      desc: 'Style · Paint',
      color: '#38BDF8',
      icon: Palette,
    },
    {
      id: 'js',
      start: jsF,
      title: 'JavaScript',
      desc: 'Logic · Switches',
      color: '#FACC15',
      icon: Zap,
    },
  ];

  const reactPop = spring({ frame: Math.max(0, frame - reactF), fps, config: SPRING_BOUNCY });
  const phoneSpring = spring({ frame, fps, config: SPRING_SMOOTH });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint={stage === 'html' ? 'neutral' : 'frontend'} intensity={0.95} showBinary={stage === 'html'} />

      <HeroTitle
        topLine="BUILD THE"
        accentLine="FRONTEND"
        subtitle="HTML · CSS · JAVASCRIPT"
        accentVariant="warm"
        top={314}
        delay={0}
      />

      {/* Phone transforms from wireframe -> rich styled UI */}
      <Phone3D
        mode={stage === 'html' ? 'wireframe' : 'frontend'}
        rotation={[-0.1, -0.18 + (stage === 'js' || stage === 'react' ? 0.12 : 0), 0.06]}
        position={[-1.22, -0.04, 0]}
        scale={0.73 + phoneSpring * 0.05}
        tapPulse={stage === 'js' || stage === 'react' ? 0.5 + Math.sin(frame * 0.25) * 0.4 : 0}
      />

      {/* Right column: stacked language cards */}
      <div
        style={{
          position: 'absolute',
          left: 492,
          top: 615,
          width: 425,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          zIndex: 38,
        }}
      >
        {cards.map((c) => {
          const p = spring({ frame: Math.max(0, frame - c.start), fps, config: SPRING_BOUNCY });
          const active = stage === c.id;
          const Icon = c.icon;
          return (
            <div
              key={c.id}
              style={{
                transform: `translateX(${(1 - p) * 110}px) scale(${active ? 1.04 : 0.96})`,
                opacity: frame < c.start - 4 ? 0.25 : Math.max(0.25, p),
              }}
            >
              <GlassCard
                variant={active ? 'warm' : 'backend'}
                style={{
                  padding: '20px 22px',
                  borderColor: active ? c.color : 'rgba(255,255,255,0.2)',
                  boxShadow: active
                    ? `0 18px 46px rgba(0,0,0,0.55), 0 0 34px ${c.color}66`
                    : '0 12px 28px rgba(0,0,0,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 18,
                    background: `${c.color}28`,
                    border: `1.5px solid ${c.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={30} color={c.color} />
                </div>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontWeight: 800, fontSize: 32, color: '#FFFFFF' }}>
                    {c.title}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 20, color: 'rgba(255,255,255,0.82)' }}>
                    {c.desc}
                  </div>
                </div>
              </GlassCard>
            </div>
          );
        })}

        {/* React framework pill pops in */}
        {frame >= reactF - 4 && (
          <div
            style={{
              marginTop: 6,
              transform: `scale(${0.7 + reactPop * 0.3})`,
              opacity: reactPop,
            }}
          >
            <GlassCard
              variant="backend"
              style={{
                padding: '16px 22px',
                borderColor: COLORS.cyan,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <Atom
                size={34}
                color={COLORS.cyan}
                style={{ transform: `rotate(${frame * 3}deg)` }}
              />
              <span style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 28, color: COLORS.cyan }}>
                React · Build Faster
              </span>
            </GlassCard>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
