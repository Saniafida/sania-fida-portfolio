"use client";
import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function Box({ size, radius = 0.02, children, ...props }: { size: [number, number, number]; radius?: number; children: React.ReactNode } & Record<string, unknown>) {
  const [w, h, d] = size;
  const geo = useMemo(() => new RoundedBoxGeometry(w, h, d, 4, Math.min(radius, w / 2, h / 2, d / 2)), [w, h, d, radius]);
  return <mesh geometry={geo} {...props}>{children}</mesh>;
}

export const Metal = ({ color = "#5b7164", rough = 0.3 }: { color?: string; rough?: number }) => (
  <meshStandardMaterial color={color} metalness={0.92} roughness={rough} />
);
export const Gloss = ({ color = "#04130d" }: { color?: string }) => (
  <meshPhysicalMaterial color={color} metalness={0.2} roughness={0.08} clearcoat={1} clearcoatRoughness={0.04} />
);
export const Pane = ({ color = "#d59248", opacity = 0.18 }: { color?: string; opacity?: number }) => (
  <meshPhysicalMaterial color={color} metalness={0.1} roughness={0.05} clearcoat={1} transparent opacity={opacity} depthWrite={false} side={THREE.DoubleSide} />
);

/** A texture drawn on a 2D canvas, redrawn once web fonts are ready. */
export function useCanvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const [made] = useState(() => {
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d")!;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return { ctx, tex };
  });
  useEffect(() => {
    const paint = () => { made.ctx.clearRect(0, 0, w, h); draw(made.ctx); made.tex.needsUpdate = true; };
    paint();
    document.fonts?.ready.then(paint);
  }, [made, w, h, draw]);
  return made;
}

/** Soft ambient shadow painted once, cheaper than real-time shadow maps. */
export function Shadow({ size, opacity = 0.6, ...props }: { size: [number, number]; opacity?: number } & Record<string, unknown>) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, "rgba(0,0,0,1)"); r.addColorStop(0.55, "rgba(0,0,0,.55)"); r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} {...props}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
}
