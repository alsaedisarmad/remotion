import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { ShoppingBag, Star, Home, Search, User } from 'lucide-react';
import { COLORS, FONT_SANS } from '../lib/theme';
import { GlassCard } from './GlassCard';

interface FloatingFoodCardsProps {
  /** Reveal progress 0..1 */
  progress?: number;
  /** Lift spread multiplier (1 = hero cover layout) */
  spread?: number;
  /** Optional vertical shift */
  offsetY?: number;
}

export const FloatingFoodCards: React.FC<FloatingFoodCardsProps> = ({
  progress = 1,
  spread = 1,
  offsetY = 0,
}) => {
  const frame = useCurrentFrame();
  const f1 = Math.sin(frame * 0.055) * 9;
  const f2 = Math.cos(frame * 0.048 + 1.1) * 7;
  const f3 = Math.sin(frame * 0.062 + 2.2) * 8;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 35,
        perspective: 1400,
        transform: `translateY(${offsetY}px)`,
        opacity: Math.min(1, progress * 1.15),
      }}
    >
      {/* 1. Floating shopping bag icon tile (top-left of phone) */}
      <div
        style={{
          position: 'absolute',
          left: 256 - (1 - progress) * 90,
          top: 632 + f2 - (1 - progress) * 40,
          transform: `rotateZ(-14deg) rotateY(22deg) scale(${0.7 + progress * 0.3})`,
        }}
      >
        <GlassCard
          variant="warm"
          style={{
            width: 82,
            height: 82,
            borderRadius: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(145deg, #FF9E57 0%, #F4558D 100%)',
          }}
        >
          <ShoppingBag size={40} color="#FFFFFF" strokeWidth={2.2} />
        </GlassCard>
      </div>

      {/* 2. Star rating pill badge (cleanly clear of hero card title) */}
      <div
        style={{
          position: 'absolute',
          left: 72 - (1 - progress) * 110,
          top: 722 + f1,
          transform: `rotateZ(-10deg) rotateY(18deg) scale(${0.75 + progress * 0.25})`,
          zIndex: 5,
        }}
      >
        <GlassCard
          variant="purple"
          style={{
            padding: '9px 15px',
            borderRadius: 18,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={17} fill={COLORS.amber} color={COLORS.amber} />
          ))}
        </GlassCard>
      </div>

      {/* 3. Main Hero 3D Burger Frosted Card */}
      <div
        style={{
          position: 'absolute',
          left: 196 - (1 - progress) * 120 * spread,
          top: 744 + f3,
          width: 294,
          transform: `rotateX(8deg) rotateY(20deg) rotateZ(-14deg) scale(${0.8 + progress * 0.2})`,
          zIndex: 4,
        }}
      >
        <GlassCard
          variant="warm"
          style={{
            padding: '14px 18px 16px',
            borderRadius: 30,
            overflow: 'visible',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: 13,
                color: '#FFE7CE',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
              }}
            >
              Signature
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: 18,
                color: '#FFFFFF',
                background: 'rgba(236,72,153,0.86)',
                padding: '2px 11px',
                borderRadius: 99,
              }}
            >
              $12
            </span>
          </div>

          {/* 3D Burger floating cleanly inside/over card center */}
          <div
            style={{
              height: 124,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'translateY(-2px)',
              filter: 'drop-shadow(0 16px 20px rgba(20, 6, 36, 0.65))',
            }}
          >
            <Img
              src={staticFile('assets/burger.png')}
              style={{ width: 158, height: 'auto', objectFit: 'contain' }}
            />
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontWeight: 900,
              fontSize: 22,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginTop: 2,
            }}
          >
            Smash Burger
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 14, color: 'rgba(255,255,255,0.86)', marginTop: 2 }}>
            Brioche · Melted Cheddar
          </div>
        </GlassCard>
      </div>

      {/* 4. Secondary compact horizontal food row card (shifted cleanly below hero card) */}
      <div
        style={{
          position: 'absolute',
          left: 66 - (1 - progress) * 140,
          top: 992 + f2 * 0.85,
          width: 236,
          transform: `rotateX(6deg) rotateY(16deg) rotateZ(-12deg) scale(${0.78 + progress * 0.22})`,
          zIndex: 6,
        }}
      >
        <GlassCard
          variant="frosted"
          style={{
            padding: '10px 14px',
            borderRadius: 22,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.28), rgba(255,146,72,0.22))',
          }}
        >
          <Img
            src={staticFile('assets/burger.png')}
            style={{ width: 50, height: 46, objectFit: 'contain' }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ height: 10, width: '90%', borderRadius: 6, background: 'rgba(255,255,255,0.88)' }} />
            <div style={{ height: 8, width: '62%', borderRadius: 6, background: 'rgba(255,255,255,0.48)', marginTop: 7 }} />
          </div>
        </GlassCard>
      </div>

      {/* 5. User Avatar + Review Card */}
      <div
        style={{
          position: 'absolute',
          left: 72 - (1 - progress) * 100,
          top: 1094 + f1 * 0.7,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          transform: `rotateZ(-8deg) rotateY(14deg) scale(${0.8 + progress * 0.2})`,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2.5px solid rgba(255,255,255,0.85)',
            boxShadow: '0 10px 24px rgba(0,0,0,0.45), 0 0 18px rgba(168,85,247,0.55)',
          }}
        >
          <Img src={staticFile('assets/avatar.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <GlassCard variant="frosted" style={{ padding: '8px 14px', borderRadius: 16 }}>
          <div style={{ display: 'flex', gap: 3 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={13} fill={COLORS.amber} color={COLORS.amber} />
            ))}
          </div>
          <div style={{ fontFamily: FONT_SANS, fontWeight: 700, fontSize: 14, color: '#fff', marginTop: 3 }}>
            “Hot &amp; fast!”
          </div>
        </GlassCard>
      </div>

      {/* 6. Lifted ADD TO CART pill button */}
      <div
        style={{
          position: 'absolute',
          left: 122 - (1 - progress) * 80,
          top: 1188 + f3 * 0.65,
          transform: `rotateZ(-10deg) rotateY(16deg) scale(${0.85 + progress * 0.15})`,
        }}
      >
        <div
          style={{
            padding: '13px 28px',
            borderRadius: 999,
            background: 'linear-gradient(90deg, #FF9E57 0%, #F4558D 100%)',
            boxShadow: '0 14px 36px rgba(244, 85, 141, 0.55), 0 0 26px rgba(255, 158, 87, 0.45)',
            border: '1.5px solid rgba(255,255,255,0.6)',
            fontFamily: FONT_SANS,
            fontWeight: 900,
            fontSize: 20,
            letterSpacing: '0.06em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span>ADD TO CART</span>
        </div>
      </div>

      {/* Mini floating bottom nav hint icons */}
      <div
        style={{
          position: 'absolute',
          left: 258,
          top: 1280,
          display: 'flex',
          gap: 18,
          opacity: 0.72 * progress,
          transform: 'rotateZ(-10deg)',
        }}
      >
        <Home size={20} color="#FF9E57" />
        <Search size={20} color="#FFFFFF" />
        <User size={20} color="#E2E8F0" />
      </div>
    </div>
  );
};
