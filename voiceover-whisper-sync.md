---
name: voiceover-whisper-sync
description: Synthesize narration (Gemini TTS -> ElevenLabs -> Kokoro am_michael) and extract exact word-level timestamps with Faster-Whisper into timings.json.
---

# Voiceover & Whisper Sync SOP

1. Check environment keys in strict priority order: `GEMINI_API_KEY` (voice `"Puck"`) → `ELEVENLABS_API_KEY` → local Kokoro ONNX (`"am_michael"`).
2. Trim leading/trailing silence per scene segment, apply short 15ms fades, insert purposeful creator pauses before reveals.
3. Save both `voiceover.wav` and `voiceover.mp3`.
4. Decode WAV to 16kHz float32 NumPy array (avoids PyAV 19 metadata incompatibility) and run `Faster-Whisper` with `word_timestamps=True`.
5. Map exact scene boundaries monotonically using distinctive anchor phrases — print an audit table confirming every scene start/duration.
6. Group captions into 3–5 word chunks breaking cleanly on punctuation and scene edges.
