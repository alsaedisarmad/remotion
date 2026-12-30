---
name: visual-qc-loop
description: Render preview stills for every scene, compare hook side-by-side with target reference, verify safe areas and watermarks, and gate final video export.
---

# Visual QC Loop

1. Render hero hook still (`frame 45`) and generate side-by-side composite with `refs/cover.jpg`.
2. Inspect critically for:
   - Depth separation (real 3D tilt, lifted Z cards, realistic rim lighting & cast shadows)
   - Diagonal cyan beam sharpness (white-hot core + layered blue/cyan bloom + flares)
   - Color harmony (Frontend warm orange/pink/purple vs Backend deep navy/cyan)
   - Typography hierarchy & glow (bold white + cyan-to-blue gradient)
   - Safe area margins (top 250px, bottom 400px, right 150px clear of text)
3. Improve components/lighting/composition and re-render — **at least 3 documented refinement passes**.
4. Render midpoint preview stills for every scene (1..10) + transition frames and assemble `qc/contact_sheet.jpg`.
5. Inspect watermark visibility across reposition intervals (every 8–10 seconds).
6. Run final `ffprobe` + `ebur128` loudness audit on `out/frontend_vs_backend.mp4`.
