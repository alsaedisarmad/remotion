# AI Motion Design Production Studio — Environment Audit & Architecture

> **Date:** 2026-12-30  
> **Host:** Dedicated Linux VM (Ubuntu 24.04, 4 vCPU, 15 GiB RAM, 85 GiB free disk, CPU/SwiftShader WebGL — no hardware GPU)

## 1. Phase 1 — Environment Audit Summary (Baseline vs Installed)

| Component | Baseline State | Status After Setup | Purpose / Strongest Capability |
|---|---|---|---|
| **Node.js / npm / pnpm / yarn** | `v22.23.5` / `12.2.2` | Ready (kept) | JS/TS runtime & toolchain |
| **Python** | `3.12.16` | Ready + `.venv` | TTS (Kokoro), Whisper timestamps, audio DSP, image prep |
| **Google Chrome** | `158.0.8127.36` | Ready (kept) | Headless WebGL/SwiftShader rendering for Remotion |
| **FFmpeg / ffprobe** | Missing | Installed (`6.1.1`) | Encoding, muxing, LUFS loudness normalization, frame inspection |
| **Blender** | Missing | Installing (`4.0.2`, GPL) | Headless 3D modeling, cycles/eevee renders, GLB export |
| **Inter / JetBrains Mono fonts** | Missing (`DejaVu`/`Liberation`/`Noto` only) | Installed (`fonts-inter`, `fonts-jetbrains-mono`) | Primary kinetic typography + code/data monospace |
| **Remotion + `@remotion/three`** | Missing | Installing (`4.0.x`) | Programmable React/3D video composition & rendering |
| **Three.js / R3F / drei** | Missing | Installing (`0.169` / `8.17` / `9.114`) | Real-time 3D phone, lighting, floating cards, server racks |
| **GSAP / Lottie** | Missing | Installing (`3.12` / `5.12`) | Timeline easing math & lightweight vector micro-animations |
| **Motion Canvas** | Missing | Configured in `tools/motion-canvas/` | Procedural vector/technical diagram animations |
| **Kokoro TTS (`am_michael`)** | Missing | Installing via `kokoro-onnx` | Local high-quality voiceover synthesis (no API key needed) |
| **Faster-Whisper** | Missing | Installing | Accurate CPU word-level timestamps for frame-locked sync |
| **Gemini / ElevenLabs API keys** | Not set in env | Fallback to Kokoro `am_michael` | Per production rule: Gemini → ElevenLabs → Kokoro |
| **Hardware GPU** | None (`/dev/dri` absent) | Using ANGLE/SwiftShader WebGL | Software WebGL rendering in headless Chrome |
| **Google Drive plugin** | Not connected | Pending user connection | Required to upload final `out/frontend_vs_backend.mp4` |
| **Existing `refs/cover.jpg`** | Not found in workspace | Generated bespoke visual target | Used strictly as visual reference; rebuilt as animated layers |

## 2. Production Stack — Role Matrix (Use Each Tool for Its Strength)

1. **Remotion (`reel/`)** — Master timeline orchestrator, word-locked captions, kinetic typography, audio mixing, watermark management, 1080×1920 H.264/AAC export.
2. **Three.js + React Three Fiber + `@remotion/three`** — Tilted 3D smartphone chassis, bevel lighting, Z-lifted frosted UI cards, isometric server racks, dynamic camera dives.
3. **Motion Canvas (`tools/motion-canvas/`)** — Optional standalone procedural vector/math diagrams rendered to transparent video or PNG sequences.
4. **GSAP** — Easing curves, timeline math utilities, staggered micro-choreography.
5. **Lottie (`lottie-web` / `lottie-react`)** — Crisp vector UI badges, icons, and micro-interactions.
6. **Blender (`4.0.2`)** — Optional complex procedural 3D assets exported as `.glb` for R3F or pre-rendered plates.
7. **FFmpeg (`6.1.1`)** — Audio mastering (`loudnorm` to `-14 LUFS`), sidechain ducking, H.264/AAC final packaging, contact-sheet QC extraction.
8. **Python Audio Pipeline (`scripts/`)** — Kokoro `am_michael` voice synthesis, Faster-Whisper word-level alignment JSON, procedural SFX & ambient background music bed.

## 3. Repository License & Integration Matrix (All 50 Referenced Repos)

> **Note:** Only packages actually installed in `motion-studio/` are marked **Installed**. Others are catalogued honestly as **Reference / Optional** — none are falsely claimed as installed.

### A. AI Motion Design Skills & Agent Workflows (01–10)
- `01–09` (`motion-skills`, `motion-design-skills`, `animation-skills`, `remotion-dev/skills`, `motion-video-skill`, `remotion-motion-graphics-skill`, `claude-remotion-skill`, `agent-skill-remotion-motion-graphics`, `awesome-motion-design-agent-skills`) — **Knowledge patterns distilled** into `skills/` & `knowledge-base/`. Check individual repo licenses (typically MIT) before vendoring verbatim.
- `10` (`awesome-code-video`) — Reference curated list.

### B. Programmable Video & Web Animation (11–25)
- `11` (`motion-canvas/motion-canvas`, MIT) — **Workspace template in `tools/motion-canvas/`**.
- `12` (`remotion-dev/remotion`, Remotion License — free for individuals/small teams ≤3) — **Installed (`reel/`)**.
- `13` (`ManimCommunity/manim`, MIT) — Optional (skip heavy LaTeX/Cairo unless mathematical plots needed).
- `14` (`greensock/GSAP`, Standard "No Charge" GSAP License) — **Installed (`reel/`)**.
- `15–19` (`lottie-web`, `lottie-react`, MIT; Android/iOS native) — **Web/React installed (`reel/`)**; mobile native not needed on Linux video server.
- `20–25` (`anime.js`, `motion`, `theatre`, `react-spring`, awesome lists) — Reference / optional.

### C. 3D, WebGL, Shaders & VFX (26–40)
- `26` (`three.js`, MIT) — **Installed (`reel/`)**.
- `27` (`react-three-fiber`, MIT) — **Installed (`reel/`)**.
- `28` (`drei`, MIT) — **Installed (`reel/`)**.
- `29–38` (`Babylon.js`, `playcanvas`, `pixijs`, `p5.js`, `regl`, `ogl`, `postprocessing`, `troika`, `three-stdlib`, `three-mesh-bvh`) — Reference / optional (R3F + Three.js covers our real-time 3D needs cleanly under SwiftShader).
- `39–40` (`glslCanvas`, `glslViewer`) — Reference; GLSL shaders run directly inside R3F `ShaderMaterial`.

### D. DCC, Compositing, NLE, Media & Audio (41–50)
- `41` (`blender`, GPL-3.0) — **Installed via apt (`4.0.2`)**.
- `42–47` (`Natron`, `opentoonz`, `synfig`, `kdenlive`, `shotcut`, `olive`) — Optional GUI tools (not installed on headless VM).
- `48` (`FFmpeg`, LGPL/GPL) — **Installed (`6.1.1`)**.
- `49` (`moviepy`, MIT) — Optional Python wrapper; direct `ffmpeg` + `numpy` + `scipy` used for higher precision & speed.
- `50` (`Tone.js`, MIT) — Browser audio; for headless offline rendering, deterministic Python NumPy/SciPy synthesis guarantees frame-accurate sync & `-14 LUFS` mastering.
