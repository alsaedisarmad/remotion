import React from 'react';
import { Composition } from 'remotion';
import { FrontendVsBackend } from './FrontendVsBackend';
import { TIMINGS } from './lib/timingHelpers';
import { VIDEO_HEIGHT, VIDEO_WIDTH } from './lib/theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="FrontendVsBackend"
      component={FrontendVsBackend}
      durationInFrames={TIMINGS.totalFrames}
      fps={TIMINGS.fps}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
