import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MessageCircle, UserPlus } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { GlassCard } from '../components/GlassCard';
import { DiagonalLightBeam } from '../components/DiagonalLightBeam';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_SANS, SAFE, SPRING_BOUNCY } from '../lib/theme';

/**
 * Scene 10: Giant question, follow button, @sarmad.alsaedi handle
 */
export const Scene10CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const commentF = wordRelFrame(10, 'comments', 2.0);
  const followF = wordRelFrame(10, 'follow', 3.4);

  const btnPop = spring({ frame: Math.max(0, frame - followF), fps, config: SPRING_BOUNCY });
  const cmtPop = spring({ frame: Math.max(0, frame - commentF), fps, config: SPRING_BOUNCY });
  const pulse = 1 + Math.sin(frame * 0.16) * 0.04;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint="dual" intensity={1.15} showBinary />

      <DiagonalLightBeam centerX={490} centerY={930} angleDeg={22} intensity={0.48} thickness={1.0} crackle={0.45} zIndex={18} scaleY={0.78} />

      <HeroTitle
        topLine="WHICH SIDE"
        accentLine="ARE YOU?"
        subtitle="TELL ME IN THE COMMENTS"
        top={310}
        delay={0}
        scale={1.06}
      />

      {/* Comment pill */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left + 80,
          top: 720,
          width: SAFE.width - 160,
          transform: `scale(${0.8 + cmtPop * 0.2})`,
          opacity: Math.max(0.4, cmtPop),
          zIndex: 40,
        }}
      >
        <GlassCard
          variant="warm"
          style={{
            padding: '24px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <MessageCircle size={40} color="#FFFFFF" />
          <span style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 34, color: '#FFFFFF' }}>
            Frontend or Backend?
          </span>
        </GlassCard>
      </div>

      {/* Follow CTA Button */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left + 130,
          top: 875,
          width: SAFE.width - 260,
          transform: `scale(${(0.75 + btnPop * 0.25) * pulse})`,
          zIndex: 45,
        }}
      >
        <div
          style={{
            padding: '26px 40px',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.cyan} 0%, ${COLORS.blue} 100%)`,
            border: '2px solid rgba(255,255,255,0.65)',
            boxShadow: `0 18px 50px rgba(0,240,255,0.48), 0 0 36px rgba(37,99,235,0.45)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <UserPlus size={38} color="#FFFFFF" strokeWidth={2.5} />
          <span style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 38, color: '#FFFFFF', letterSpacing: '0.04em' }}>
            FOLLOW
          </span>
        </div>
      </div>

      {/* Handle Card */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left + 120,
          top: 1035,
          width: SAFE.width - 240,
          textAlign: 'center',
          zIndex: 42,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 900,
            fontSize: 40,
            color: '#FFFFFF',
            textShadow: `0 0 22px rgba(0,240,255,0.55)`,
          }}
        >
          @sarmad.alsaedi
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 600,
            fontSize: 24,
            color: '#A5F3FC',
            marginTop: 8,
            letterSpacing: '0.08em',
          }}
        >
          TikTok · Instagram · Tech Explained Simply
        </div>
      </div>
    </AbsoluteFill>
  );
};
