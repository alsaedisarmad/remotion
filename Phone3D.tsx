import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';

interface Phone3DProps {
  /** Mode controls screen texture split */
  mode?: 'split' | 'frontend' | 'backend' | 'crack' | 'wireframe';
  /** Tilt rotation in radians [rx, ry, rz] */
  rotation?: [number, number, number];
  /** Slight breathing animation amplitude */
  floatAmp?: number;
  /** Split progress 0..1 when mode='crack' or 'split' */
  splitProgress?: number;
  /** Scale of phone mesh */
  scale?: number;
  /** Horizontal/vertical position in 3D world */
  position?: [number, number, number];
  /** Optional glowing tap pulse 0..1 on Order button */
  tapPulse?: number;
  /** Width & height of ThreeCanvas viewport */
  width?: number;
  height?: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function buildScreenTexture(
  mode: Phone3DProps['mode'],
  frame: number,
  tapPulse: number
): THREE.CanvasTexture {
  const W = 512;
  const H = 1040;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const drawFrontend = () => {
    const grad = ctx.createLinearGradient(0, 0, W * 0.75, H);
    grad.addColorStop(0, '#FF9E57');
    grad.addColorStop(0.36, '#F86B8B');
    grad.addColorStop(0.72, '#A848B8');
    grad.addColorStop(1, '#582F8A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Search bar top
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    drawRoundedRect(ctx, 36, 98, W - 72, 54, 27);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Category pills
    const pills = [
      { x: 36, w: 120, active: true },
      { x: 170, w: 112, active: false },
      { x: 296, w: 108, active: false },
    ];
    pills.forEach((p) => {
      ctx.fillStyle = p.active ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.22)';
      drawRoundedRect(ctx, p.x, 178, p.w, 40, 20);
      ctx.fill();
    });

    // Main hero food card inside screen
    const cardGrad = ctx.createLinearGradient(36, 250, 36, 610);
    cardGrad.addColorStop(0, 'rgba(255,255,255,0.26)');
    cardGrad.addColorStop(1, 'rgba(255,255,255,0.09)');
    ctx.fillStyle = cardGrad;
    drawRoundedRect(ctx, 36, 248, W - 72, 340, 34);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.42)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Warm food highlight plate circle
    const plateGrad = ctx.createRadialGradient(195, 388, 12, 195, 388, 115);
    plateGrad.addColorStop(0, 'rgba(255, 224, 150, 0.85)');
    plateGrad.addColorStop(0.55, 'rgba(255, 136, 76, 0.35)');
    plateGrad.addColorStop(1, 'rgba(255, 136, 76, 0)');
    ctx.fillStyle = plateGrad;
    ctx.beginPath();
    ctx.arc(195, 388, 115, 0, Math.PI * 2);
    ctx.fill();

    // Secondary mini food rows
    for (let i = 0; i < 2; i++) {
      const y = 618 + i * 114;
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      drawRoundedRect(ctx, 36, y, W - 72, 92, 24);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,214,170,0.45)';
      drawRoundedRect(ctx, 56, y + 16, 60, 60, 14);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      drawRoundedRect(ctx, 136, y + 24, 180, 16, 8);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      drawRoundedRect(ctx, 136, y + 50, 115, 12, 6);
      ctx.fill();
    }

    // Order / Add to cart button glowing
    const btnGrad = ctx.createLinearGradient(36, 870, W - 36, 870);
    btnGrad.addColorStop(0, '#FF9E57');
    btnGrad.addColorStop(1, '#EC4899');
    ctx.fillStyle = btnGrad;
    drawRoundedRect(ctx, 36, 858, W - 72, 68, 34);
    ctx.fill();
    if (tapPulse > 0) {
      ctx.strokeStyle = `rgba(255,255,255,${tapPulse})`;
      ctx.lineWidth = 6 * tapPulse;
      ctx.stroke();
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 26px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ORDER NOW', W / 2, 901);

    // Bottom tab bar
    ctx.fillStyle = 'rgba(24, 14, 48, 0.55)';
    ctx.fillRect(0, 956, W, 84);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i === 0 ? '#FF9E57' : 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(82 + i * 116, 994, i === 0 ? 11 : 8, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawBackend = () => {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#030B1D');
    bg.addColorStop(0.5, '#061B3B');
    bg.addColorStop(1, '#020917');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Fine PCB Grid
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Circuit traces running up & down
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.72)';
    ctx.lineWidth = 2.6;
    for (let i = 0; i < 9; i++) {
      const x = 180 + i * 36;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 150 + (i % 3) * 40);
      ctx.lineTo(x + (i % 2 === 0 ? 18 : -18), 210 + (i % 3) * 40);
      ctx.lineTo(x + (i % 2 === 0 ? 18 : -18), H);
      ctx.stroke();
      // Traveling data pulse
      const py = ((frame * (7 + (i % 3) * 2) + i * 110) % H);
      ctx.fillStyle = '#E0FFFF';
      ctx.beginPath();
      ctx.arc(x + (i % 2 === 0 ? 18 : -18), py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing server rack modules inside phone
    const racks = [
      { x: 220, y: 290, w: 120, h: 250 },
      { x: 356, y: 290, w: 120, h: 250 },
      { x: 220, y: 580, w: 120, h: 250 },
      { x: 356, y: 580, w: 120, h: 250 },
    ];
    racks.forEach((rk, ri) => {
      ctx.fillStyle = 'rgba(4, 18, 42, 0.94)';
      drawRoundedRect(ctx, rk.x, rk.y, rk.w, rk.h, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.75)';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      for (let slot = 0; slot < 6; slot++) {
        const sy = rk.y + 18 + slot * 36;
        ctx.fillStyle = 'rgba(14, 165, 233, 0.20)';
        drawRoundedRect(ctx, rk.x + 12, sy, rk.w - 24, 24, 5);
        ctx.fill();
        // Blinking LEDs
        for (let led = 0; led < 3; led++) {
          const on = Math.sin(frame * 0.25 + ri * 2.1 + slot * 1.4 + led * 0.9) > 0;
          ctx.fillStyle = on ? (led === 2 ? '#34D399' : '#00F0FF') : 'rgba(0,240,255,0.2)';
          ctx.beginPath();
          ctx.arc(rk.x + 24 + led * 14, sy + 12, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = 'rgba(0, 240, 255, 0.48)';
        drawRoundedRect(ctx, rk.x + 68, sy + 9, 30, 6, 3);
        ctx.fill();
      }
    });

    // Subtle glowing cyan corner nodes
    ctx.fillStyle = '#00F0FF';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(240 + i * 44, 180 + (i % 2) * 32, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  if (mode === 'frontend') {
    drawFrontend();
  } else if (mode === 'backend') {
    drawBackend();
  } else if (mode === 'wireframe') {
    ctx.fillStyle = '#08152E';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    drawRoundedRect(ctx, 36, 98, W - 72, 54, 24);
    ctx.stroke();
    drawRoundedRect(ctx, 36, 190, W - 72, 350, 28);
    ctx.stroke();
    drawRoundedRect(ctx, 36, 578, W - 72, 120, 22);
    ctx.stroke();
    drawRoundedRect(ctx, 36, 730, W - 72, 120, 22);
    ctx.stroke();
    drawRoundedRect(ctx, 36, 882, W - 72, 72, 36);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 28px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('<header>', W / 2, 134);
    ctx.fillText('<hero-card />', W / 2, 376);
    ctx.fillText('<menu-item />', W / 2, 648);
    ctx.fillText('<button>Order</button>', W / 2, 926);
  } else {
    // Signature split matching cover.jpg (diagonal cut from upper-right-center to lower-left-center)
    drawFrontend();
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(W * 0.66, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, H);
    ctx.lineTo(W * 0.24, H);
    ctx.closePath();
    ctx.clip();
    drawBackend();
    ctx.restore();

    // Glowing diagonal seam directly on screen surface
    const seamGrad = ctx.createLinearGradient(W * 0.66, 0, W * 0.24, H);
    seamGrad.addColorStop(0, '#00F0FF');
    seamGrad.addColorStop(0.5, '#FFFFFF');
    seamGrad.addColorStop(1, '#00F0FF');
    ctx.strokeStyle = seamGrad;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(W * 0.66, 0);
    ctx.lineTo(W * 0.24, H);
    ctx.stroke();
  }

  // Generic speaker notch at top center (non-branded rounded pill)
  ctx.fillStyle = '#050A18';
  drawRoundedRect(ctx, W / 2 - 74, 24, 148, 36, 18);
  ctx.fill();
  ctx.fillStyle = '#142646';
  ctx.beginPath();
  ctx.arc(W / 2 + 44, 42, 7, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const PhoneMesh: React.FC<{
  mode: Phone3DProps['mode'];
  rotation: [number, number, number];
  position: [number, number, number];
  scale: number;
  floatAmp: number;
  tapPulse: number;
}> = ({ mode, rotation, position, scale, floatAmp, tapPulse }) => {
  const frame = useCurrentFrame();

  const bodyGeometry = useMemo(() => {
    const w = 2.68;
    const h = 5.42;
    const r = 0.40;
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 5,
    });
    geo.center();
    return geo;
  }, []);

  const screenGeometry = useMemo(() => {
    const w = 2.48;
    const h = 5.18;
    const r = 0.30;
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

    const geo = new THREE.ShapeGeometry(shape, 24);
    // Normalize UVs 0..1
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
    }
    uv.needsUpdate = true;
    return geo;
  }, []);

  // Refresh canvas texture smoothly (every 2 frames keeps SwiftShader ultra-fast while LEDs/pulses animate!)
  const texFrame = Math.floor(frame / 2) * 2;
  const screenTexture = useMemo(
    () => buildScreenTexture(mode, texFrame, tapPulse),
    [mode, texFrame, tapPulse]
  );

  // Subtle living orbital float
  const rx = rotation[0] + Math.sin(frame * 0.032) * 0.025 * floatAmp;
  const ry = rotation[1] + Math.cos(frame * 0.026) * 0.038 * floatAmp;
  const rz = rotation[2] + Math.sin(frame * 0.019) * 0.012 * floatAmp;
  const py = position[1] + Math.sin(frame * 0.04) * 0.06 * floatAmp;

  return (
    <group rotation={[rx, ry, rz]} position={[position[0], py, position[2]]} scale={scale}>
      {/* Metallic dark titanium-navy extruded body */}
      <mesh geometry={bodyGeometry}>
        <meshStandardMaterial
          color="#2c446e"
          metalness={0.82}
          roughness={0.20}
          emissive="#091a38"
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Thin cyan rim accent ring around chassis edge */}
      <mesh position={[0, 0, 0.145]} geometry={screenGeometry} scale={[1.022, 1.015, 1]}>
        <meshStandardMaterial
          color="#0a1f3d"
          metalness={0.9}
          roughness={0.16}
          emissive="#00F0FF"
          emissiveIntensity={0.26}
        />
      </mesh>

      {/* Emissive glass screen */}
      <mesh position={[0, 0, 0.178]} geometry={screenGeometry}>
        <meshBasicMaterial map={screenTexture} toneMapped={false} />
      </mesh>

      {/* Subtle glass reflection sheen strip */}
      <mesh position={[-0.45, 0.4, 0.185]} rotation={[0, 0, 0.42]}>
        <planeGeometry args={[0.38, 4.9]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.075} />
      </mesh>

      {/* Side hardware buttons */}
      <mesh position={[1.385, 0.78, 0.0]}>
        <boxGeometry args={[0.07, 0.78, 0.12]} />
        <meshStandardMaterial color="#38BDF8" metalness={0.88} roughness={0.24} emissive="#00A8FF" emissiveIntensity={0.22} />
      </mesh>
      <mesh position={[-1.385, 1.02, 0.0]}>
        <boxGeometry args={[0.06, 0.56, 0.11]} />
        <meshStandardMaterial color="#64748B" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[-1.385, 0.25, 0.0]}>
        <boxGeometry args={[0.06, 0.56, 0.11]} />
        <meshStandardMaterial color="#64748B" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
};

export const Phone3D: React.FC<Phone3DProps> = ({
  mode = 'split',
  rotation = [-0.14, 0.32, -0.34],
  floatAmp = 1,
  scale = 1,
  position = [0, -0.1, 0],
  tapPulse = 0,
  width = 900,
  height = 1080,
}) => {
  const { width: compW, height: compH } = useVideoConfig();
  return (
    <div
      style={{
        position: 'absolute',
        left: (compW - width) / 2,
        top: (compH - height) / 2 + 120,
        width,
        height,
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 36, position: [0, 0, 10.6], near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      >
        {/* Studio 3-point + dual-world colored rim lighting */}
        <ambientLight intensity={0.75} color="#CBE5FF" />
        <directionalLight position={[-6, 6, 8]} intensity={2.2} color="#FFD7BA" />
        <directionalLight position={[7, 3, 6]} intensity={2.8} color="#38F2FF" />
        <pointLight position={[3.2, -1.2, 4.0]} intensity={4.0} color="#00F0FF" distance={14} />
        <pointLight position={[-3.4, 1.5, 3.6]} intensity={3.2} color="#FF7A59" distance={14} />
        <PhoneMesh
          mode={mode}
          rotation={rotation}
          position={position}
          scale={scale}
          floatAmp={floatAmp}
          tapPulse={tapPulse}
        />
      </ThreeCanvas>
    </div>
  );
};
