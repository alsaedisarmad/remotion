import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { TIMINGS, sceneDurationFrames, getScene } from './lib/timingHelpers';
import { Captions } from './components/Captions';
import { Watermark } from './components/Watermark';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02TwoSides } from './scenes/Scene02TwoSides';
import { Scene03FoodApp } from './scenes/Scene03FoodApp';
import { Scene04LanguagesFE } from './scenes/Scene04LanguagesFE';
import { Scene05ServerDive } from './scenes/Scene05ServerDive';
import { Scene06Database } from './scenes/Scene06Database';
import { Scene07APIFlow } from './scenes/Scene07APIFlow';
import { Scene08Security } from './scenes/Scene08Security';
import { Scene09Choice } from './scenes/Scene09Choice';
import { Scene10CTA } from './scenes/Scene10CTA';

const SCENE_COMPONENTS: Record<number, React.FC> = {
  1: Scene01Hook,
  2: Scene02TwoSides,
  3: Scene03FoodApp,
  4: Scene04LanguagesFE,
  5: Scene05ServerDive,
  6: Scene06Database,
  7: Scene07APIFlow,
  8: Scene08Security,
  9: Scene09Choice,
  10: Scene10CTA,
};

export const FrontendVsBackend: React.FC = () => {
  const { fps } = TIMINGS;

  return (
    <AbsoluteFill style={{ backgroundColor: '#030816', overflow: 'hidden' }}>
      {/* Mastered -14 LUFS audio track: Kokoro am_michael VO + procedural SFX + ducked synth bed */}
      <Audio src={staticFile('audio/final_mix.mp3')} />

      {/* 10 Exact Whisper-aligned Scenes */}
      {TIMINGS.scenes.map((sc) => {
        const Comp = SCENE_COMPONENTS[sc.id];
        const from = Math.round(getScene(sc.id).start * fps);
        const duration = sceneDurationFrames(sc.id);
        return (
          <Sequence key={sc.id} from={from} durationInFrames={duration} name={`Scene ${sc.id} - ${sc.slug}`}>
            <Comp />
          </Sequence>
        );
      })}

      {/* Word-highlighted Captions locked to Faster-Whisper word timestamps */}
      <Captions chunks={TIMINGS.captions} />

      {/* Mandatory moving Watermark on EVERY frame including end card */}
      <Watermark />
    </AbsoluteFill>
  );
};
