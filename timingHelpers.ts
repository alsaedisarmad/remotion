import timingsData from './timings.json';

export interface SceneTiming {
  id: number;
  slug: string;
  title: string;
  text: string;
  start: number;
  speechEnd: number;
  end: number;
  duration: number;
}

export const TIMINGS = timingsData;
export const SCENES: SceneTiming[] = timingsData.scenes;

export function getScene(id: number): SceneTiming {
  const s = SCENES.find((sc) => sc.id === id);
  if (!s) throw new Error(`Scene ${id} missing in timings.json`);
  return s;
}

/**
 * Return frame offset RELATIVE to scene start when a word is spoken (real Whisper timestamp).
 */
export function wordRelFrame(sceneId: number, keyword: string, fallbackSec: number): number {
  const sc = getScene(sceneId);
  const kw = keyword.toLowerCase().replace(/[^a-z0-9]/g, '');
  const match = TIMINGS.words.find(
    (w) =>
      w.sceneId === sceneId &&
      w.word.toLowerCase().replace(/[^a-z0-9]/g, '').includes(kw)
  );
  const tSec = match ? match.start - sc.start : fallbackSec;
  return Math.max(0, Math.round(tSec * TIMINGS.fps));
}

export function sceneDurationFrames(sceneId: number): number {
  const sc = getScene(sceneId);
  return Math.max(30, Math.round((sc.end - sc.start) * TIMINGS.fps));
}
