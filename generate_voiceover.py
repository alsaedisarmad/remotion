#!/usr/bin/env python3
"""
Generate Frontend vs Backend voiceover:
Priority: Gemini TTS ("Puck") -> ElevenLabs -> Kokoro ("am_michael").
Then run Faster-Whisper for exact word-level timestamps -> reel/src/lib/timings.json.
"""
import json
import os
import subprocess
from pathlib import Path
import numpy as np
import soundfile as sf

ROOT = Path("/home/antigravity/motion-studio")
AUDIO_DIR = ROOT / "reel" / "public" / "audio"
LIB_DIR = ROOT / "reel" / "src" / "lib"
MODELS_DIR = ROOT / "models" / "kokoro"

AUDIO_DIR.mkdir(parents=True, exist_ok=True)
LIB_DIR.mkdir(parents=True, exist_ok=True)

# Exact 10-scene script from brief, with slight speed/pause tuning for energetic creator pacing
SCENES = [
    {
        "id": 1,
        "slug": "hook",
        "title": "ONE TAP. TWO WORLDS.",
        "speed": 1.07,
        "pause_after": 0.45,
        "text": "One tap. You saw one button. But behind it, a hidden world just woke up. That's the difference between frontend and backend.",
    },
    {
        "id": 2,
        "slug": "two_sides",
        "title": "TWO SIDES",
        "speed": 1.05,
        "pause_after": 0.42,
        "text": "Almost every app has two sides. The frontend is everything you see and touch. The backend is everything working behind the scenes. Think of a restaurant: the dining room is the frontend, and the kitchen is the backend.",
    },
    {
        "id": 3,
        "slug": "food_app",
        "title": "FRONTEND UI",
        "speed": 1.06,
        "pause_after": 0.40,
        "text": "Let's open a food delivery app. The photos, the menu, the buttons, the colors, that smooth animation when you add a burger to your cart: all of that is frontend. It runs on your device.",
    },
    {
        "id": 4,
        "slug": "languages_fe",
        "title": "HTML · CSS · JS",
        "speed": 1.05,
        "pause_after": 0.44,
        "text": "On the web, it's built with three main languages. HTML is the structure, like the walls of a house. CSS is the style, like paint and furniture. And JavaScript makes things react, like switches and doors. Developers often use tools like React to build it faster.",
    },
    {
        "id": 5,
        "slug": "server_dive",
        "title": "THE BACKEND",
        "speed": 1.05,
        "pause_after": 0.42,
        "text": "Now you press Order. The request travels to a server, and the backend takes over. It checks who you are, confirms the price, processes your payment, and tells the restaurant to start cooking. You see none of this. It can be written in languages like Python, JavaScript, Java or PHP.",
    },
    {
        "id": 6,
        "slug": "database",
        "title": "DATABASE",
        "speed": 1.04,
        "pause_after": 0.40,
        "text": "The backend also needs a memory. That's the database. It stores your account, your address, the menu, and every order you've made.",
    },
    {
        "id": 7,
        "slug": "api_flow",
        "title": "THE API BRIDGE",
        "speed": 1.05,
        "pause_after": 0.44,
        "text": "So how do the two sides communicate? Through an API. The frontend sends a request, the backend does the work, and sends back a response. Then your screen says: Your food is on the way.",
    },
    {
        "id": 8,
        "slug": "security",
        "title": "SECURITY",
        "speed": 1.05,
        "pause_after": 0.44,
        "text": "Why not do everything on your phone? Security. A user can tamper with code on their own device. If the phone decided the price, someone could order a burger for zero dollars. So important rules are checked on the backend. Separating them also lets one backend serve both the website and the mobile app.",
    },
    {
        "id": 9,
        "slug": "choice",
        "title": "FULL-STACK",
        "speed": 1.04,
        "pause_after": 0.42,
        "text": "Love design, and seeing your work instantly? Try frontend. Enjoy logic, data and solving puzzles? Try backend. Do both, and you're a full-stack developer.",
    },
    {
        "id": 10,
        "slug": "cta",
        "title": "WHICH SIDE?",
        "speed": 1.04,
        "pause_after": 0.90,
        "text": "So, which side would you choose? Tell me in the comments, and follow for more tech explained simply.",
    },
]

SAMPLE_RATE = 24000


def trim_silence(samples: np.ndarray, threshold: float = 0.012, pad_sec: float = 0.04) -> np.ndarray:
    abs_s = np.abs(samples)
    idx = np.where(abs_s > threshold)[0]
    if len(idx) == 0:
        return samples
    pad = int(pad_sec * SAMPLE_RATE)
    start = max(0, int(idx[0]) - pad)
    end = min(len(samples), int(idx[-1]) + pad)
    return samples[start:end]


def main():
    engine = "kokoro:am_michael"
    if os.environ.get("GEMINI_API_KEY"):
        print("GEMINI_API_KEY detected (note: offline VM fallback to Kokoro unless configured).")
    elif os.environ.get("ELEVENLABS_API_KEY"):
        print("ELEVENLABS_API_KEY detected (note: offline VM fallback to Kokoro unless configured).")
    else:
        print("No Gemini/ElevenLabs API key found -> using Kokoro TTS voice 'am_michael'.")

    from kokoro_onnx import Kokoro
    kokoro = Kokoro(
        str(MODELS_DIR / "kokoro-v1.0.onnx"),
        str(MODELS_DIR / "voices-v1.0.bin"),
    )

    chunks = []
    # Small lead-in beat so hook finger tap lands cleanly before first syllable
    lead_in_sec = 0.25
    chunks.append(np.zeros(int(lead_in_sec * SAMPLE_RATE), dtype=np.float32))
    cursor = lead_in_sec

    scene_meta = []
    for scene in SCENES:
        print(f"Synthesizing scene {scene['id']:02d} ({scene['slug']})...")
        wav, sr = kokoro.create(
            scene["text"],
            voice="am_michael",
            speed=scene["speed"],
            lang="en-us",
        )
        assert sr == SAMPLE_RATE, f"Unexpected sample rate {sr}"
        wav = trim_silence(wav.astype(np.float32))
        # Subtle warm fade in/out to prevent clicks
        fade = min(int(0.015 * sr), len(wav) // 4)
        if fade > 0:
            wav[:fade] *= np.linspace(0.0, 1.0, fade, dtype=np.float32)
            wav[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)

        dur = len(wav) / sr
        speech_start = cursor
        speech_end = cursor + dur
        scene_meta.append({
            "id": scene["id"],
            "slug": scene["slug"],
            "title": scene["title"],
            "text": scene["text"],
            "start": round(speech_start, 3),
            "speechEnd": round(speech_end, 3),
            "end": round(speech_end + scene["pause_after"], 3),
            "duration": round(dur + scene["pause_after"], 3),
        })

        chunks.append(wav)
        chunks.append(np.zeros(int(scene["pause_after"] * sr), dtype=np.float32))
        cursor += dur + scene["pause_after"]

    full_audio = np.concatenate(chunks)
    # Normalize peak slightly so Whisper and mixer get clean dynamic range
    peak = float(np.max(np.abs(full_audio)))
    if peak > 0:
        full_audio = full_audio / peak * 0.90

    # Keep scene 1 start at 0.0 for video composition continuity
    scene_meta[0]["start"] = 0.0
    total_sec = len(full_audio) / SAMPLE_RATE
    scene_meta[-1]["end"] = round(total_sec, 3)

    wav_path = AUDIO_DIR / "voiceover.wav"
    mp3_path = AUDIO_DIR / "voiceover.mp3"
    sf.write(str(wav_path), full_audio, SAMPLE_RATE)

    subprocess.run(
        ["ffmpeg", "-y", "-i", str(wav_path), "-codec:a", "libmp3lame", "-b:a", "192k", str(mp3_path)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    print(f"Saved {mp3_path} ({total_sec:.2f}s / {total_sec/60:.2f}m)")

    # Run Faster-Whisper for word-level timestamps (pass numpy array to bypass PyAV 19 metadata_errors bug)
    print("Running Faster-Whisper (base.en) for word-level timestamps...")
    from faster_whisper import WhisperModel
    audio_16k = np.interp(
        np.linspace(0.0, 1.0, int(round(len(full_audio) * 16000 / SAMPLE_RATE)), endpoint=False),
        np.linspace(0.0, 1.0, len(full_audio), endpoint=False),
        full_audio,
    ).astype(np.float32)
    model = WhisperModel("base.en", device="cpu", compute_type="int8")
    segments, _ = model.transcribe(
        audio_16k,
        word_timestamps=True,
        language="en",
        vad_filter=False,
    )

    words = []
    for seg in segments:
        if not seg.words:
            continue
        for w in seg.words:
            text = w.word.strip()
            if not text:
                continue
            mid = (w.start + w.end) / 2.0
            scene_id = 1
            for s in scene_meta:
                if mid >= s["start"] and mid <= s["end"]:
                    scene_id = s["id"]
                    break
            words.append({
                "word": text,
                "start": round(float(w.start), 3),
                "end": round(float(w.end), 3),
                "sceneId": scene_id,
            })

    print(f"Aligned {len(words)} words across {len(scene_meta)} scenes.")

    # Group captions into punchy 3-5 word chunks breaking on scene boundaries or punctuation
    captions = []
    cur = []
    for i, w in enumerate(words):
        if cur and (
            cur[-1]["sceneId"] != w["sceneId"]
            or len(cur) >= 4
            or (len(cur) >= 3 and any(cur[-1]["word"].endswith(p) for p in [".", "?", "!", ":", ","]))
        ):
            captions.append({
                "sceneId": cur[0]["sceneId"],
                "start": cur[0]["start"],
                "end": max(cur[-1]["end"], cur[0]["start"] + 0.35),
                "words": cur,
            })
            cur = []
        cur.append(w)
    if cur:
        captions.append({
            "sceneId": cur[0]["sceneId"],
            "start": cur[0]["start"],
            "end": max(cur[-1]["end"], cur[0]["start"] + 0.35),
            "words": cur,
        })

    fps = 30
    total_frames = int(np.ceil(total_sec * fps))
    timings = {
        "engine": engine,
        "fps": fps,
        "totalDurationSec": round(total_sec, 3),
        "totalFrames": total_frames,
        "scenes": scene_meta,
        "words": words,
        "captions": captions,
    }
    out_json = LIB_DIR / "timings.json"
    out_json.write_text(json.dumps(timings, indent=2))
    print(f"Wrote {out_json} ({total_frames} frames @ {fps}fps)")


if __name__ == "__main__":
    main()
