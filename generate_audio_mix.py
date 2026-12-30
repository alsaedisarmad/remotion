#!/usr/bin/env python3
"""
Procedural royalty-free sound design + ducked synth music bed.
Reads reel/src/lib/timings.json (Whisper word timestamps) so every SFX hits on exact frame!
Outputs mastered reel/public/audio/final_mix.mp3 at -14 LUFS.
"""
import json
import subprocess
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

ROOT = Path("/home/antigravity/motion-studio")
AUDIO_DIR = ROOT / "reel" / "public" / "audio"
TIMINGS = json.loads((ROOT / "reel" / "src" / "lib" / "timings.json").read_text())

SR = 44100


def resample_linear(sig: np.ndarray, orig_sr: int, target_sr: int) -> np.ndarray:
    if orig_sr == target_sr:
        return sig
    n_out = int(round(len(sig) * target_sr / orig_sr))
    x_old = np.linspace(0.0, 1.0, len(sig), endpoint=False)
    x_new = np.linspace(0.0, 1.0, n_out, endpoint=False)
    return np.interp(x_new, x_old, sig).astype(np.float32)


def add_stereo(buf: np.ndarray, sound: np.ndarray, start_sec: float, gain: float = 1.0, pan: float = 0.0):
    if sound.ndim == 1:
        l_g = gain * np.cos((pan + 1.0) * np.pi / 4.0)
        r_g = gain * np.sin((pan + 1.0) * np.pi / 4.0)
        st = np.stack([sound * l_g, sound * r_g], axis=1)
    else:
        st = sound * gain
    i0 = int(round(start_sec * SR))
    if i0 >= len(buf) or i0 + len(st) <= 0:
        return
    s0 = max(0, -i0)
    d0 = max(0, i0)
    n = min(len(st) - s0, len(buf) - d0)
    buf[d0:d0 + n] += st[s0:s0 + n]


def make_impact(dur: float = 0.85) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Deep sub pitch drop 135Hz -> 32Hz
    freq = 32.0 + 103.0 * np.exp(-t * 9.5)
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    sub = np.sin(phase) * np.exp(-t * 4.2)
    # Crisp glass/screen crack noise burst
    rng = np.random.default_rng(42)
    noise = rng.standard_normal(len(t))
    sos = butter(3, [1400, 6800], btype="bandpass", fs=SR, output="sos")
    crack = sosfilt(sos, noise) * np.exp(-t * 18.0) * 0.55
    # Secondary snap shard at 0.04s
    snap_env = np.exp(-np.maximum(0.0, t - 0.04) * 35.0) * (t >= 0.04)
    crack += sosfilt(sos, rng.standard_normal(len(t))) * snap_env * 0.35
    return np.tanh((sub * 1.15 + crack) * 1.15).astype(np.float32) * 0.85


def make_click(dur: float = 0.065) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    tone = np.sin(2 * np.pi * (1650 * np.exp(-t * 42) + 420) * t) * np.exp(-t * 70)
    rng = np.random.default_rng(7)
    tick = rng.standard_normal(len(t)) * np.exp(-t * 210) * 0.35
    return ((tone + tick) * 0.55).astype(np.float32)


def make_whoosh(dur: float = 0.48, pitch: float = 1.0) -> np.ndarray:
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    rng = np.random.default_rng(int(pitch * 1000))
    noise = rng.standard_normal(n)
    # Dual-band sweep via modulated mix of low/mid/high filtered noise
    low = sosfilt(butter(2, [180 * pitch, 650 * pitch], btype="bandpass", fs=SR, output="sos"), noise)
    mid = sosfilt(butter(2, [650 * pitch, 2400 * pitch], btype="bandpass", fs=SR, output="sos"), noise)
    high = sosfilt(butter(2, [2000 * pitch, 6000 * pitch], btype="bandpass", fs=SR, output="sos"), noise)
    env = np.sin(np.pi * t / dur) ** 1.6
    w1 = np.clip(1.0 - t / (dur * 0.55), 0.0, 1.0)
    w3 = np.clip((t - dur * 0.35) / (dur * 0.65), 0.0, 1.0)
    w2 = 1.0 - 0.5 * (w1 + w3)
    sig = (low * w1 + mid * w2 + high * w3) * env
    # Subtle stereo pan
    pan = np.linspace(-0.7, 0.7, n)
    st = np.stack([sig * np.cos((pan + 1) * np.pi / 4), sig * np.sin((pan + 1) * np.pi / 4)], axis=1)
    return (st * 0.65).astype(np.float32)


def make_riser(dur: float = 0.75) -> np.ndarray:
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    freq = 160.0 * (2.0 ** (t / dur * 2.6))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    tone = (np.sin(phase) * 0.5 + np.sin(phase * 1.5) * 0.25)
    rng = np.random.default_rng(19)
    air = sosfilt(butter(2, [900, 5200], btype="bandpass", fs=SR, output="sos"), rng.standard_normal(n)) * 0.28
    env = (t / dur) ** 2.2 * np.minimum(1.0, (dur - t) / 0.04)
    return ((tone + air) * env * 0.38).astype(np.float32)


def make_chime(dur: float = 1.1) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Bright major-9th bell arpeggio (C6, E6, G6, D7)
    notes = [(0.00, 1046.5), (0.055, 1318.5), (0.11, 1568.0), (0.165, 2349.3)]
    out = np.zeros_like(t)
    for start, f in notes:
        dt = np.maximum(0.0, t - start)
        mask = t >= start
        env = np.exp(-dt * 4.5) * mask
        out += (np.sin(2 * np.pi * f * dt) + 0.32 * np.sin(2 * np.pi * f * 2 * dt) * np.exp(-dt * 8)) * env
    return (out * 0.16).astype(np.float32)


def make_buzz(dur: float = 0.36) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Subtle detuned saw-square security alert
    s1 = np.sign(np.sin(2 * np.pi * 138.0 * t))
    s2 = np.sign(np.sin(2 * np.pi * 144.0 * t))
    raw = (s1 + s2) * 0.5
    filtered = sosfilt(butter(3, 980, btype="lowpass", fs=SR, output="sos"), raw)
    # Double-blip envelope
    b1 = ((t >= 0.0) & (t < 0.13)).astype(np.float32) * np.exp(-np.maximum(0, t - 0.01) * 10)
    b2 = ((t >= 0.16) & (t < 0.34)).astype(np.float32) * np.exp(-np.maximum(0, t - 0.17) * 9)
    return (filtered * (b1 + b2) * 0.28).astype(np.float32)


def make_bg_music(total_sec: float) -> np.ndarray:
    """Clean, subtle modern tech/editorial synth pulse bed (104 BPM, Am - F - C - G)."""
    n = int(np.ceil(total_sec * SR))
    t = np.arange(n, dtype=np.float32) / SR
    bpm = 104.0
    beat = 60.0 / bpm
    bar = beat * 4.0

    # Chord roots & fifths/thirds in Hz
    chords = [
        (110.00, 164.81, 220.00, 261.63),  # Am
        (87.31, 130.81, 174.61, 220.00),   # F
        (130.81, 196.00, 261.63, 329.63),  # C
        (98.00, 146.83, 196.00, 246.94),   # G
    ]

    pad_l = np.zeros(n, dtype=np.float32)
    pad_r = np.zeros(n, dtype=np.float32)
    bar_idx = (t / bar).astype(np.int32)
    bar_pos = np.mod(t, bar) / bar
    bar_env = np.sin(np.pi * np.clip(bar_pos, 0, 1)) ** 0.45

    for ci, chord in enumerate(chords):
        mask = (bar_idx % 4 == ci).astype(np.float32)
        if not np.any(mask):
            continue
        for fi, f in enumerate(chord):
            detune = 1.0 + (fi - 1.5) * 0.0022
            sig = np.sin(2 * np.pi * f * detune * t) * 0.16
            if fi >= 2:
                sig += np.sin(2 * np.pi * f * 2.0 * t) * 0.04
            if fi % 2 == 0:
                pad_l += sig * mask * bar_env
            else:
                pad_r += sig * mask * bar_env

    # Gentle soft muted pluck pulse every eighth note
    eighth = beat / 2.0
    step_idx = (t / eighth).astype(np.int32)
    step_dt = np.mod(t, eighth)
    pluck_env = np.exp(-step_dt * 18.0)
    pluck = np.zeros(n, dtype=np.float32)
    for ci, chord in enumerate(chords):
        for s in range(8):
            note_f = chord[s % len(chord)] * (2.0 if s in (2, 6) else 1.0)
            m = ((bar_idx % 4 == ci) & (step_idx % 8 == s)).astype(np.float32)
            pluck += np.sin(2 * np.pi * note_f * t) * pluck_env * m * 0.09

    # Subtle sub kick on beats 1 and 3
    kick_dt = np.mod(t, beat * 2.0)
    kf = 48.0 + 42.0 * np.exp(-kick_dt * 32.0)
    kick = np.sin(2 * np.pi * kf * kick_dt) * np.exp(-kick_dt * 14.0) * 0.14

    l = pad_l + pluck * 0.8 + kick
    r = pad_r + pluck * 1.0 + kick

    # Warm low-pass so music never fights voice frequencies
    sos = butter(2, 1650, btype="lowpass", fs=SR, output="sos")
    l = sosfilt(sos, l).astype(np.float32)
    r = sosfilt(sos, r).astype(np.float32)

    # Fade in/out
    fi = min(int(1.2 * SR), n // 4)
    fo = min(int(2.2 * SR), n // 4)
    env = np.ones(n, dtype=np.float32)
    env[:fi] = np.linspace(0.0, 1.0, fi)
    env[-fo:] = np.linspace(1.0, 0.0, fo)
    return np.stack([l * env, r * env], axis=1)


def find_word_time(keyword: str, scene_id: int, fallback: float) -> float:
    kw = keyword.lower().strip(".,?!:")
    for w in TIMINGS["words"]:
        if w["sceneId"] == scene_id and kw in w["word"].lower():
            return float(w["start"])
    return fallback


def main():
    vo_wav, vo_sr = sf.read(str(AUDIO_DIR / "voiceover.wav"))
    if vo_wav.ndim > 1:
        vo_wav = vo_wav.mean(axis=1)
    vo = resample_linear(vo_wav.astype(np.float32), vo_sr, SR)

    total_sec = TIMINGS["totalDurationSec"]
    n = max(len(vo), int(np.ceil(total_sec * SR)))
    if len(vo) < n:
        vo = np.pad(vo, (0, n - len(vo)))

    # 1. Background music ducked dynamically under VO
    music = make_bg_music(n / SR)[:n]
    # Compute smooth VO RMS envelope for clean sidechain ducking
    win = int(0.08 * SR)
    vo_sq = np.convolve(vo ** 2, np.ones(win) / win, mode="same")
    vo_env = np.sqrt(np.maximum(0.0, vo_sq))
    vo_active = np.clip((vo_env - 0.015) / 0.08, 0.0, 1.0)
    # Duck from 0.24 down to 0.065 while voice speaks
    duck = 0.24 - 0.175 * vo_active
    music_ducked = music * duck[:, None]

    # 2. SFX bed keyed strictly to real Whisper timestamps + scene boundaries
    sfx = np.zeros((n, 2), dtype=np.float32)

    scenes = {s["id"]: s for s in TIMINGS["scenes"]}

    # Hook: crisp tap + deep impact/crack right on "One tap"
    add_stereo(sfx, make_click(), 0.12, gain=0.65)
    add_stereo(sfx, make_impact(), 0.16, gain=0.78)
    add_stereo(sfx, make_riser(0.65), max(0.0, find_word_time("hidden", 1, 2.2) - 0.55), gain=0.42)
    add_stereo(sfx, make_chime(0.9), find_word_time("difference", 1, 5.0), gain=0.45)

    # Scene transitions: whoosh centered on each scene start
    for sid in range(2, 11):
        st = scenes[sid]["start"]
        pitch = 0.88 + (sid % 3) * 0.14
        add_stereo(sfx, make_whoosh(0.46, pitch), max(0.0, st - 0.22), gain=0.52)

    # Scene 3: food UI pops / add to cart click + chime
    add_stereo(sfx, make_click(), find_word_time("photos", 3, scenes[3]["start"] + 2.0), gain=0.40, pan=-0.2)
    add_stereo(sfx, make_click(), find_word_time("menu", 3, scenes[3]["start"] + 2.6), gain=0.40, pan=0.2)
    add_stereo(sfx, make_click(), find_word_time("burger", 3, scenes[3]["start"] + 5.0), gain=0.55)
    add_stereo(sfx, make_chime(0.75), find_word_time("cart", 3, scenes[3]["start"] + 5.8), gain=0.38)

    # Scene 4: HTML / CSS / JS / React clicks
    for kw, p in [("html", -0.35), ("css", 0.0), ("javascript", 0.35), ("react", 0.0)]:
        add_stereo(sfx, make_click(), find_word_time(kw, 4, scenes[4]["start"] + 2.0), gain=0.48, pan=p)

    # Scene 5: press Order -> deep dive riser -> backend server impact
    add_stereo(sfx, make_click(), find_word_time("press", 5, scenes[5]["start"] + 0.5), gain=0.60)
    add_stereo(sfx, make_riser(0.75), max(0.0, find_word_time("server", 5, scenes[5]["start"] + 2.0) - 0.65), gain=0.48)
    add_stereo(sfx, make_impact(0.65), find_word_time("backend", 5, scenes[5]["start"] + 3.0), gain=0.42)

    # Scene 6: Database table snaps
    for kw in ["account", "address", "menu", "order"]:
        add_stereo(sfx, make_click(), find_word_time(kw, 6, scenes[6]["start"] + 2.0), gain=0.42)

    # Scene 7: API request/response chime
    add_stereo(sfx, make_whoosh(0.36, 1.25), find_word_time("request", 7, scenes[7]["start"] + 3.0), gain=0.38)
    add_stereo(sfx, make_whoosh(0.36, 0.92), find_word_time("response", 7, scenes[7]["start"] + 5.0), gain=0.38)
    add_stereo(sfx, make_chime(1.0), find_word_time("way", 7, scenes[7]["speechEnd"] - 0.4), gain=0.58)

    # Scene 8: $0 price hack -> error buzz & red lock block!
    add_stereo(sfx, make_buzz(), find_word_time("tamper", 8, scenes[8]["start"] + 2.8), gain=0.42)
    add_stereo(sfx, make_buzz(), find_word_time("zero", 8, scenes[8]["start"] + 6.5), gain=0.68)
    add_stereo(sfx, make_chime(0.8), find_word_time("checked", 8, scenes[8]["start"] + 9.2), gain=0.42)

    # Scene 9: choice flips + full-stack merge chime
    add_stereo(sfx, make_click(), find_word_time("design", 9, scenes[9]["start"] + 0.5), gain=0.42, pan=-0.3)
    add_stereo(sfx, make_click(), find_word_time("logic", 9, scenes[9]["start"] + 3.2), gain=0.42, pan=0.3)
    add_stereo(sfx, make_riser(0.60), max(0.0, find_word_time("full-stack", 9, scenes[9]["speechEnd"] - 0.8) - 0.55), gain=0.45)
    add_stereo(sfx, make_chime(1.1), find_word_time("full-stack", 9, scenes[9]["speechEnd"] - 0.8), gain=0.62)

    # Scene 10: CTA follow chime
    add_stereo(sfx, make_click(), find_word_time("follow", 10, scenes[10]["start"] + 2.4), gain=0.48)
    add_stereo(sfx, make_chime(1.2), find_word_time("simply", 10, scenes[10]["speechEnd"] - 0.5), gain=0.52)

    # Combine VO (mono centered) + ducked music + SFX
    vo_stereo = np.stack([vo * 0.96, vo * 0.96], axis=1)
    mix = vo_stereo + music_ducked + sfx * 0.85

    # Soft limiter to keep peaks clean before loudnorm
    mix = np.tanh(mix * 0.95) * 0.96

    raw_wav = AUDIO_DIR / "final_mix_raw.wav"
    final_mp3 = AUDIO_DIR / "final_mix.mp3"
    sf.write(str(raw_wav), mix, SR)

    # Loudness normalize to exact -14 LUFS broadcast/Reel target
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_wav),
            "-af", "loudnorm=I=-14:TP=-1.0:LRA=7",
            "-ar", "44100", "-codec:a", "libmp3lame", "-b:a", "192k",
            str(final_mp3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    print(f"Mastered {final_mp3} (-14 LUFS target, {n/SR:.2f}s)")


if __name__ == "__main__":
    main()
