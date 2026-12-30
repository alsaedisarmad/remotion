# Motion Design Knowledge Base

A structured, production-ready technical director reference used by every automated Reel and commercial project in this studio.

## 1. Animation Principles (Keynote & Broadcast Grade)
- **Spring physics over linear interpolation:** Use damped springs (`damping: 14–22`, `stiffness: 110–220`, `mass: 0.7–1.2`) for UI cards lifting off devices and headline slams. Reserve linear `interpolate` only for continuous background drift, progress bars, and constant-speed data packets.
- **Staging & Hierarchy:** One hero focal point per beat. Secondary elements stay 30–50% dimmer, lower contrast, or subtly defocused in Z.
- **Anticipation & Follow-Through:** Before major impacts (finger tap, screen crack, camera dive), compress/scale down 4–6 frames (`0.93` scale) then snap through with subtle overshoot (`1.03 → 1.0`).
- **Continuous Life:** Something meaningful changes every **1.0–2.0 seconds** — micro-parallax drift, LED blinks, traveling data pulses, kinetic word highlights, or camera push-ins.
- **Clamp Everything:** Always pass `{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }` to Remotion `interpolate()` unless intentional overshoot is required.

## 2. Cinematic Transitions (Varied Across Every Scene)
Never repeat the same transition twice in a row. Rotate through:
1. **Diagonal Cyan Beam Sweep** — Primary signature motif slicing Frontend ↔ Backend at `-22°`.
2. **3D Screen Crack / Split Reveal** — Tilted phone opens along the beam revealing server depth behind it.
3. **Zoom-Through Camera Dive** — Scale + Z-perspective push straight into a UI button or server rack.
4. **Shape Morph / Card Flip** — Rounded Y-axis `rotateY(180deg)` flip morphing choice cards into a merged full-stack emblem.
5. **Masked Wipe** — Hard-edge diagonal or circular clip-path wipe synchronized to whoosh SFX peak.

## 3. Advanced Typography & Safe Area Rules (9:16 Vertical Reels)
- **Primary Font:** `Inter` (`700–900` for display headlines, `500–600` for UI labels), `JetBrains Mono` for SQL/API/binary data.
- **Hero Title Stack:**
  - Top line: Huge pure white uppercase (`#FFFFFF`) with crisp dark drop shadow.
  - Accent line: Cyan-to-electric-blue gradient (`#00F0FF → #38BDF8 → #2563EB`) with multi-layer soft cyan glow (`0 0 28px rgba(0,240,255,0.45)`).
  - Sub-headline: Wide-tracked uppercase (`letter-spacing: 0.14em`), cyan-white tint.
- **Mandatory Safe Area (1080×1920):**
  - Top clear zone: `0–250px` (no text/titles/captions)
  - Bottom clear zone: `1520–1920px` (400px bottom clear)
  - Right clear zone: `930–1080px` (150px right clear — platform action icons)
  - **Content box:** `x: 64..920` (width ~`856px`), `y: 260..1500` (height ~`1240px`).
- **Captions:** 3–5 words max per chunk, large bold readable text, active word highlighted in electric cyan pill/glow, positioned cleanly around `y: 1320–1480px` (above the 400px bottom danger zone).

## 4. 2D & 3D Camera Techniques
- **3D Tilt Hero Framing:** Tilted smartphone chassis around `rotation = [-0.14, 0.36, -0.30]` (radians) for dynamic isometric-keynote depth.
- **Parallax Layer Separation:** Background grid (`z = -8`), circuit traces (`z = -4`), chassis (`z = 0`), lifted UI glass cards (`z = +0.55` to `+1.35`), floating hero burger (`z = +1.75`).
- **Gentle Orbital Breathing:** Slow sinusoidal camera drift (`±0.03 rad`, `±0.08` translation) keeps static holds feeling filmed on a robotic motion-control rig.

## 5. Lighting, Color & Visual Contrast System (Target: `refs/cover.jpg`)
- **Canvas:** Deep navy `#04091A` with radial center glow `#0A1A3A`, 48px technical grid at 6–10% opacity cyan-blue.
- **Frontend World:** Warm sunset orange `#FF8A4C`, coral pink `#F4558D`, vibrant violet `#7C3AED` — translucent frosted glass cards (`rgba(255,255,255,0.16)`, `backdropFilter: blur(18px)`, `1px solid rgba(255,255,255,0.32)`), soft warm drop shadows.
- **Backend World:** Obsidian navy `#050C1F`, glowing electric cyan `#00F0FF`, secondary azure `#0EA5E9`, emerald success `#10B981`, crimson security error `#EF4444` — server racks, PCB traces, blinking LED arrays, monospace SQL tables.
- **Diagonal Seam Beam:** White-hot `3px` core + `18px` cyan glow + `90px` soft blue bloom + animated plasma flare traveling along the seam.

## 6. Particle Systems & Ambient Energy
- Deterministic seeded floating particles (never `Math.random()` inside render — always seeded by index + frame!).
- Vertical drifting binary streams (`0`/`1`) on backend perimeter.
- Persistent **Glowing "Order" Dot** traveling across scenes as the visual narrative thread (UI button → wire/request → server rack → DB → API response → confirmation).

## 7. Sound Design & Loudness Standards
- **Voiceover First:** Male energetic warm creator (`am_michael` via Kokoro when API keys absent), slightly sped/trimmed for punchy Reel pacing, short natural beats before reveals.
- **SFX Vocabulary:**
  - Deep sub impact + glass crack on hook tap
  - Filtered noise whoosh on every scene transition (peak aligned to wipe midpoint)
  - Crisp tactile UI click on taps/buttons
  - Rising shimmer sweep (riser) 0.6s before major reveals
  - Harmonic major-chord chime on success (`Order Confirmed`, `Full-Stack`)
  - Low distorted buzz / alert blip on errors (`$0` price hack, red lock block)
- **Background Music:** Subtle modern synth pulse bed generated deterministically, **sidechain-ducked ~-14 dB below voiceover**, gently swelling during brief pauses.
- **Final Master:** Integrated loudness **-14.0 LUFS ± 0.5**, true peak **≤ -1.0 dBTP** via FFmpeg `loudnorm`.

## 8. Quality Control Checklist (Phase 5)
Never declare a render complete without inspecting actual rendered frames:
1. Hook frame side-by-side comparison vs `refs/cover.jpg` (≥3 iterative refinement passes on depth, glow, card lift, beam intensity, title balance).
2. Preview frame extracted for **every single scene (1–10)** + key transition midpoints.
3. Verify zero clipping, zero overlapping text/cards, strict safe-area compliance.
4. Confirm `@sarmad.alsaedi` + icons + `TikTok | Instagram` watermark visible and legible on every frame (including end card) and smoothly relocated every 8–10s.
5. Verify final MP4 streams via `ffprobe` (`1080x1920`, `30fps`, `h264`, `aac`, duration matches VO) and integrated LUFS via `ffmpeg -af ebur128`.
