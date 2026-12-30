---
name: remotion-3d-stage
description: Build reusable @remotion/three WebGL hardware mockups paired with high-DPI frosted glass layers, diagonal beam dividers, and deterministic particles.
---

# Remotion 3D Stage SOP

1. Always use deterministic seeded helpers (never `Math.random()`) inside render functions.
2. Render metallic device chassis via `ExtrudeGeometry` with bevels + studio 3-point & dual-world colored rim lights in `@remotion/three`.
3. Keep high-DPI typography, icons, SQL nodes, and transparent product cutouts in crisp DOM/SVG layers aligned to the 3D camera.
4. Throttle procedural CanvasTexture redraws cleanly (`Math.floor(frame / 2) * 2`) to maintain smooth motion and fast SwiftShader headless rendering.
5. Pass `--gl=angle` on Linux headless Chrome VMs without `/dev/dri` GPU hardware.
