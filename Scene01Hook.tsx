import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CyberBackdrop } from '../components/CyberBackdrop';
import { HeroTitle } from '../components/HeroTitle';
import { Phone3D } from '../components/Phone3D';
import { FloatingFoodCards } from '../components/FloatingFoodCards';
import { ServerRackPanel } from '../components/ServerRackPanel';
import { DiagonalLightBeam } from '../components/DiagonalLightBeam';
import { OrderDot } from '../components/OrderDot';
import { wordRelFrame } from '../lib/timingHelpers';
import { COLORS, SPRING_BOUNCY, SPRING_SMOOTH } from '../lib/theme';

/**
 * Scene 1: HOOK — Rebuilt cover.jpg hero shot as live animated 3D layers!
 * "One tap. You saw one button. But behind it, a hidden world just woke up.
 *  That's the difference between frontend and backend."
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tapFrame = 5;
  const crackFrame = Math.max(12, wordRelFrame(1, 'behind', 2.0));
  const worldFrame = wordRelFrame(1, 'world', 3.4);
  const diffFrame = wordRelFrame(1, 'frontend', 5.8);

  // Subtle camera punch on tap impact
  const tapImpact =
    frame >= tapFrame && frame < tapFrame + 16
      ? Math.sin(((frame - tapFrame) / 16) * Math.PI) * 0.045
      : 0;
  const crackPulse =
    frame >= crackFrame && frame < crackFrame + 18
      ? Math.sin(((frame - crackFrame) / 18) * Math.PI) * 0.032
      : 0;

  // Opening choreography: immediately lush & dramatic (even on frame 0-60!)
  // So preview frame ~45 looks straight out of a Cinema4D commercial matching cover.jpg!
  const phoneEnter = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: SPRING_SMOOTH,
  });
  const cardsLift = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: SPRING_BOUNCY,
  });
  const racksReveal = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: SPRING_SMOOTH,
  });
  const beamIntensity = interpolate(frame, [4, 14, crackFrame, crackFrame + 12], [0.55, 1.0, 1.35, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Glowing order dot wakes up right after the tap and rides down the cyan beam
  const dotProg = interpolate(frame, [tapFrame, diffFrame + 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dotX = interpolate(dotProg, [0, 0.45, 1], [385, 515, 625]);
  const dotY = interpolate(dotProg, [0, 0.45, 1], [1225, 1020, 915]);

  // Subtle finger/tap ripple ring right over the Order button
  const rippleT = interpolate(frame, [tapFrame, tapFrame + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phoneScale = 1.02 + phoneEnter * 0.05 + tapImpact + crackPulse;
  const phoneRotY = 0.28 + interpolate(frame, [0, 220], [-0.04, 0.08], { extrapolateRight: 'clamp' });
  const focusShift = frame >= worldFrame ? Math.sin((frame - worldFrame) * 0.04) * 0.03 : 0;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <CyberBackdrop tint="dual" gridOpacity={1} showBinary intensity={1.08} />

      {/* Cover-matched Hero Title Stack inside safe area, cleanly below watermark */}
      <HeroTitle
        topLine="FRONTEND"
        accentLine="VS BACKEND"
        subtitle="ONE TAP. TWO WORLDS."
        top={314}
        delay={0}
        scale={0.96}
      />

      {/* Real 3D tilted smartphone (@remotion/three) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(${(1 - phoneEnter) * 70 - 12}px) scale(${1 + focusShift})`,
          transformOrigin: '50% 58%',
        }}
      >
        <Phone3D
          mode="split"
          rotation={[-0.14, phoneRotY, -0.34]}
          position={[0.10, 0.24, 0]}
          scale={phoneScale * 0.85}
          floatAmp={1.0}
          tapPulse={frame >= tapFrame && frame < tapFrame + 26 ? 1 - rippleT : 0}
        />
      </div>

      {/* Lifted 3D warm frontend food UI cards */}
      <FloatingFoodCards progress={cardsLift} spread={1} offsetY={16} />

      {/* Backend glowing SQL & API nodes with PCB traces */}
      <ServerRackPanel progress={racksReveal} offsetX={-6} offsetY={18} />

      {/* Signature electric cyan diagonal dividing beam — tapered below headline */}
      <DiagonalLightBeam
        centerX={518}
        centerY={1035}
        angleDeg={21.0}
        intensity={beamIntensity}
        thickness={1.05}
        crackle={0.85}
      />

      {/* Tap ripple burst on Order button */}
      {rippleT > 0 && rippleT < 1 && (
        <div
          style={{
            position: 'absolute',
            left: 330 - rippleT * 90,
            top: 1215 - rippleT * 90,
            width: 110 + rippleT * 180,
            height: 110 + rippleT * 180,
            borderRadius: '50%',
            border: `4px solid ${COLORS.cyan}`,
            boxShadow: `0 0 28px ${COLORS.cyan}`,
            opacity: (1 - rippleT) * 0.9,
            zIndex: 55,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Persistent glowing Order Dot */}
      <OrderDot
        x={dotX}
        y={dotY}
        size={22}
        color={frame < crackFrame ? COLORS.feOrange : COLORS.cyan}
        trail={[
          { x: dotX - 18, y: dotY + 14 },
          { x: dotX - 34, y: dotY + 26 },
        ]}
      />
    </AbsoluteFill>
  );
};
