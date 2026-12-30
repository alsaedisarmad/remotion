export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;

// Mandatory Safe Areas (no text inside these margins)
export const SAFE = {
  top: 250,
  bottom: 400,
  right: 150,
  left: 64,
  width: VIDEO_WIDTH - 64 - 150, // 866px
  height: VIDEO_HEIGHT - 250 - 400, // 1270px
};

// Visual Identity locked to refs/cover.jpg
export const COLORS = {
  navyDeep: '#030816',
  navyMid: '#07122B',
  navySoft: '#0D1E45',
  gridLine: 'rgba(56, 189, 248, 0.085)',

  white: '#FFFFFF',
  offWhite: '#E2E8F0',
  muted: '#94A3B8',

  // Signature cyan-to-blue glow
  cyan: '#00F0FF',
  cyanSoft: '#38BDF8',
  blue: '#2563EB',
  blueDeep: '#1D4ED8',

  // Frontend warm sunset palette (orange -> pink -> purple)
  feOrange: '#FF9248',
  feCoral: '#F4558D',
  fePink: '#EC4899',
  fePurple: '#7C3AED',
  feDeepPurple: '#4C1D95',

  // Backend deep cyan/emerald/crimson palette
  beDark: '#050E24',
  bePanel: '#081838',
  green: '#10B981',
  greenBright: '#34D399',
  red: '#EF4444',
  redBright: '#F87171',
  amber: '#FBBF24',
};

export const FONT_SANS = '"Inter", "Inter Display", system-ui, -apple-system, sans-serif';
export const FONT_MONO = '"JetBrains Mono", "Liberation Mono", ui-monospace, monospace';

export const SPRING_SNAPPY = {
  damping: 16,
  stiffness: 180,
  mass: 0.75,
};

export const SPRING_SMOOTH = {
  damping: 22,
  stiffness: 115,
  mass: 1.0,
};

export const SPRING_BOUNCY = {
  damping: 12,
  stiffness: 190,
  mass: 0.7,
};
