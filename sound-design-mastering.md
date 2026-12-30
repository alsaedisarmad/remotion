---
name: sound-design-mastering
description: Synthesize royalty-free procedural SFX and ducked background music bed aligned to Whisper word timestamps, then master final audio to -14 LUFS.
---

# Sound Design & Mastering SOP

1. Read `reel/src/lib/timings.json` (real word timestamps from Faster-Whisper).
2. Map event cues deterministically:
   - `tap/click`: tactile high-mid transient + short body click
   - `impact/crack`: sub drop (110Hz → 34Hz) + filtered crack noise burst
   - `whoosh`: band-passed stereo-swept noise aligned to transition peaks
   - `riser`: harmonic upward sweep leading into reveals
   - `chime`: warm major-9th bell chord on success moments
   - `buzz`: short detuned low-mid square/saw alert on errors
3. Generate ambient tech synth bed (subtle pulse, warm low-passed pad, crisp soft shaker).
4. Duck background music under voiceover dynamically using smoothed RMS envelope (~13–15 dB ducking).
5. Normalize master mix using FFmpeg `loudnorm=I=-14:TP=-1.0:LRA=7`.
