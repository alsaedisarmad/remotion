import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_SANS, SAFE } from '../lib/theme';

export interface WordTiming {
  word: string;
  start: number;
  end: number;
  sceneId: number;
}

export interface CaptionChunk {
  sceneId: number;
  start: number;
  end: number;
  words: WordTiming[];
}

interface CaptionsProps {
  chunks: CaptionChunk[];
}

export const Captions: React.FC<CaptionsProps> = ({ chunks }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  // Find active chunk (tiny 0.08s grace hold after end prevents flicker)
  const chunk = chunks.find((c) => nowSec >= c.start - 0.04 && nowSec <= c.end + 0.08);
  if (!chunk) return null;

  const chunkStartFrame = Math.round(chunk.start * fps);
  const enter = spring({
    frame: Math.max(0, frame - chunkStartFrame),
    fps,
    config: { damping: 18, stiffness: 240, mass: 0.6 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.left,
        width: SAFE.width,
        top: 1358, // Safely above the 400px bottom margin (ends ~1455px)
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 80,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px 14px',
          padding: '14px 26px',
          borderRadius: 24,
          background: 'rgba(3, 8, 24, 0.72)',
          border: '1.5px solid rgba(56, 189, 248, 0.28)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55), 0 0 24px rgba(0, 240, 255, 0.14)',
          transform: `translateY(${(1 - enter) * 16}px) scale(${0.94 + enter * 0.06})`,
          opacity: interpolate(enter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
          maxWidth: SAFE.width - 12,
        }}
      >
        {chunk.words.map((w, idx) => {
          const isCurrent = nowSec >= w.start - 0.03 && nowSec <= w.end + 0.06;
          const isPast = nowSec > w.end + 0.06;
          return (
            <span
              key={`${chunk.start}-${idx}`}
              style={{
                fontFamily: FONT_SANS,
                fontWeight: isCurrent ? 900 : 800,
                fontSize: 44,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: isCurrent ? '#02101F' : isPast ? COLORS.white : 'rgba(226,232,240,0.82)',
                background: isCurrent
                  ? `linear-gradient(135deg, ${COLORS.cyan} 0%, #38BDF8 100%)`
                  : 'transparent',
                padding: isCurrent ? '2px 13px' : '2px 3px',
                borderRadius: 12,
                boxShadow: isCurrent ? `0 0 20px rgba(0, 240, 255, 0.65)` : 'none',
                transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
                textShadow: isCurrent ? 'none' : '0 2px 10px rgba(0,0,0,0.75)',
                display: 'inline-block',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
