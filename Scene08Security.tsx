import React from 'react';
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Lock, ShieldAlert, Smartphone, Monitor, Server } from 'lucide-react';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { GlassCard } from '../components/GlassCard';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, FONT_MONO, FONT_SANS, SAFE, SPRING_BOUNCY, SPRING_SMOOTH } from '../lib/theme';

/**
 * Scene 8: Price hacked to $0 -> red lock blocks it -> one backend serves web + mobile
 */
export const Scene08Security: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tamperF = wordRelFrame(8, 'tamper', 3.4);
  const zeroF = wordRelFrame(8, 'zero', 7.6);
  const rulesF = wordRelFrame(8, 'checked', 11.2);
  const bothF = wordRelFrame(8, 'website', 15.2);

  const hacked = frame >= zeroF - 8;
  const blocked = frame >= rulesF - 6;
  const showClients = frame >= bothF - 10;

  const lockPop = spring({ frame: Math.max(0, frame - (rulesF - 6)), fps, config: SPRING_BOUNCY });
  const shake =
    frame >= zeroF - 6 && frame < zeroF + 18
      ? Math.sin((frame - zeroF) * 2.2) * 14 * (1 - (frame - zeroF + 6) / 24)
      : 0;
  const clientsIn = spring({ frame: Math.max(0, frame - (bothF - 10)), fps, config: SPRING_SMOOTH });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint={hacked && !blocked ? 'danger' : 'backend'} intensity={1.1} />

      <HeroTitle
        topLine="WHY"
        accentLine="SEPARATE?"
        subtitle={hacked ? (blocked ? 'BACKEND ENFORCES RULES' : 'TAMPERING DETECTED') : 'SECURITY FIRST'}
        accentVariant={hacked && !blocked ? 'red' : blocked ? 'green' : 'cyan'}
        top={314}
        delay={0}
      />

      {/* Price tampering card */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left + 32,
          top: 565,
          width: SAFE.width - 64,
          transform: `translateX(${shake}px)`,
          zIndex: 35,
        }}
      >
        <GlassCard
          variant={blocked ? 'success' : hacked ? 'danger' : 'warm'}
          style={{
            padding: '28px 30px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <Img
            src={staticFile('assets/burger.png')}
            style={{ width: 150, height: 'auto', objectFit: 'contain' }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: 'rgba(255,255,255,0.72)' }}>
              {frame >= tamperF && !blocked ? 'CLIENT CODE MODIFIED' : 'CHECKOUT PRICE'}
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 78,
                color: blocked ? COLORS.greenBright : hacked ? COLORS.redBright : '#FFFFFF',
                lineHeight: 1.0,
                marginTop: 6,
                textDecoration: hacked && blocked ? 'none' : 'none',
              }}
            >
              {blocked ? '$12.00' : hacked ? '$0.00' : '$12.00'}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 20, color: '#FFFFFF', marginTop: 8 }}>
              {blocked ? '✓ Verified on server' : hacked ? '⚠ Client tampered!' : 'Smash Burger'}
            </div>
          </div>

          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: 24,
              background: blocked
                ? 'rgba(16,185,129,0.22)'
                : hacked
                  ? 'rgba(239,68,68,0.25)'
                  : 'rgba(255,255,255,0.16)',
              border: `2px solid ${blocked ? COLORS.greenBright : hacked ? COLORS.redBright : 'rgba(255,255,255,0.35)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${blocked ? 0.8 + lockPop * 0.2 : 1})`,
              flexShrink: 0,
            }}
          >
            {blocked ? (
              <Lock size={44} color={COLORS.greenBright} />
            ) : (
              <ShieldAlert size={44} color={hacked ? COLORS.redBright : '#FFFFFF'} />
            )}
          </div>
        </GlassCard>
      </div>

      {/* Multi-client advantage strip: One backend -> Web + Mobile */}
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: 905,
          width: SAFE.width,
          transform: `translateY(${(1 - clientsIn) * 60}px)`,
          opacity: showClients ? clientsIn : 0.14,
          zIndex: 35,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          <GlassCard variant="warm" style={{ flex: 1, padding: '24px 16px', textAlign: 'center' }}>
            <Monitor size={42} color="#FFFFFF" style={{ margin: '0 auto 10px' }} />
            <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 24, color: '#FFFFFF' }}>
              Website
            </div>
          </GlassCard>

          <GlassCard
            variant="backend"
            style={{
              flex: 1.25,
              padding: '26px 16px',
              textAlign: 'center',
              borderColor: COLORS.cyan,
              boxShadow: `0 0 38px rgba(0,240,255,0.35)`,
            }}
          >
            <Server size={48} color={COLORS.cyan} style={{ margin: '0 auto 10px' }} />
            <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 26, color: COLORS.cyan }}>
              ONE BACKEND
            </div>
          </GlassCard>

          <GlassCard variant="warm" style={{ flex: 1, padding: '24px 16px', textAlign: 'center' }}>
            <Smartphone size={42} color="#FFFFFF" style={{ margin: '0 auto 10px' }} />
            <div style={{ fontFamily: FONT_SANS, fontWeight: 900, fontSize: 24, color: '#FFFFFF' }}>
              Mobile App
            </div>
          </GlassCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};
