"use client";
import { useFrame } from "@react-three/fiber";
import { useCallback, useMemo, useRef } from "react";
import * as THREE from "three";
import { bus } from "@/lib/bus";
import { Box, Gloss, Metal, Pane, Shadow, useCanvasTexture } from "./parts";

const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";
const K = "#efc9a1", T = "#eec89f", S = "#f2dbc3", W = "#f8e9da", D = "#a89f8f";
const CODE: [string, string][][] = [
  [["class ", K], ["SaniaFida ", T], ["extends ", K], ["Developer {", W]],
  [["  final ", K], ["stack = [", W], ["'Flutter'", S], [", ", W], ["'Laravel'", S], [",", W]],
  [["    ", W], ["'Android'", S], [", ", W], ["'Unity'", S], ["];", W]],
  [],
  [["  Future", T], ["<Product> ", D], ["build", K], ["(Idea idea) ", W], ["async ", K], ["{", W]],
  [["    final ", K], ["design = ", W], ["await ", K], ["sketch(idea);", W]],
  [["    final ", K], ["app = ", W], ["await ", K], ["code(design);", W]],
  [["    return ", K], ["test(app);", W]],
  [["  }", W]],
  [["}", W]],
];
const TOTAL = CODE.flat().reduce((n, [t]) => n + t.length, 0);

function editor(c: CanvasRenderingContext2D, chars: number) {
  c.fillStyle = "#061912"; c.fillRect(0, 0, 1280, 820);
  c.fillStyle = "#071f17"; c.fillRect(0, 0, 250, 820); c.fillRect(250, 0, 1030, 58);
  c.fillStyle = "#0b271e"; c.fillRect(250, 0, 250, 58);
  c.fillStyle = "#d99a55"; c.fillRect(250, 56, 250, 2);
  c.font = `22px ${MONO}`;
  c.fillStyle = W; c.fillText("sania_fida.dart", 280, 37);
  ["lib", "  main.dart", "  sania_fida.dart", "  screens", "  services", "test", "pubspec.yaml"].forEach((f, i) => {
    if (i === 2) { c.fillStyle = "#113227"; c.fillRect(0, 78 + i * 42, 250, 42); }
    c.fillStyle = i === 2 ? W : D; c.fillText(f, 28, 107 + i * 42);
  });
  c.font = `26px ${MONO}`;
  let left = chars;
  CODE.forEach((line, row) => {
    const y = 130 + row * 50;
    c.fillStyle = "#2c4c3f"; c.fillText(String(row + 1).padStart(2, " "), 272, y);
    let x = 334;
    for (const [text, color] of line) {
      const part = text.slice(0, Math.max(0, left));
      left -= text.length;
      c.fillStyle = color; c.fillText(part, x, y);
      x += c.measureText(part).width;
      if (part.length && part.length < text.length) { c.fillStyle = "#f9e4cf"; c.fillRect(x + 2, y - 23, 3, 29); }
    }
  });
  c.fillStyle = "#733c03"; c.fillRect(0, 784, 1280, 36);
  c.fillStyle = W; c.font = `19px ${MONO}`; c.fillText("Flutter   Dart   main", 24, 809);
}

/** Rows of keys with real proportions, drawn with one instanced mesh. */
function Keys() {
  const keys = useMemo(() => {
    const rows = [
      Array(14).fill(1), [1.5, ...Array(12).fill(1), 1.5], [1.8, ...Array(11).fill(1), 2.2],
      [2.3, ...Array(10).fill(1), 2.7], [1, 1, 1, 1.25, 5.5, 1.25, 1, 1, 1],
    ];
    return rows.flatMap((row, r) => {
      const unit = 3.2 / row.reduce((a, b) => a + b, 0);
      let x = -1.6;
      return row.map((w) => { const k = { x: x + (w * unit) / 2, z: -0.78 + r * 0.215, w: w * unit - 0.03 }; x += w * unit; return k; });
    });
  }, []);
  const set = useCallback((m: THREE.InstancedMesh | null) => {
    if (!m) return;
    const o = new THREE.Object3D();
    keys.forEach((k, i) => { o.position.set(k.x, 0.064, k.z); o.scale.set(k.w, 0.022, 0.185); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    m.instanceMatrix.needsUpdate = true;
  }, [keys]);
  return (
    <instancedMesh ref={set} args={[undefined, undefined, keys.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#061b14" metalness={0.4} roughness={0.45} />
    </instancedMesh>
  );
}

function Laptop() {
  const draw = useCallback((c: CanvasRenderingContext2D) => editor(c, bus.reduced ? TOTAL : 0), []);
  const screen = useCanvasTexture(1280, 820, draw);
  const last = useRef(-1);
  useFrame(({ clock }) => {
    if (bus.reduced) return;
    const n = Math.min(TOTAL, Math.floor((clock.elapsedTime * 24) % (TOTAL + 200)));
    if (n !== last.current) { last.current = n; editor(screen.ctx, n); screen.tex.needsUpdate = true; }
  });
  return (
    <group>
      <Box size={[3.6, 0.1, 2.45]} radius={0.045}><Metal color="#5a7063" rough={0.34} /></Box>
      <Box size={[3.34, 0.012, 1.12]} position={[0, 0.049, -0.35]}><Metal color="#0d2b21" rough={0.5} /></Box>
      <Keys />
      <Box size={[1.35, 0.008, 0.72]} position={[0, 0.051, 0.7]}><Metal color="#7d8577" rough={0.22} /></Box>
      <mesh position={[0, 0.05, -1.21]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.055, 0.055, 3.1, 24]} /><Metal color="#113226" /></mesh>
      <group position={[0, 0.06, -1.21]} rotation={[-0.24, 0, 0]}>
        <Box size={[3.6, 2.36, 0.06]} radius={0.03} position={[0, 1.18, -0.01]}><Metal color="#5a7063" rough={0.34} /></Box>
        <Box size={[3.54, 2.3, 0.012]} position={[0, 1.18, 0.022]}><Gloss /></Box>
        <mesh position={[0, 1.19, 0.031]}>
          <planeGeometry args={[3.38, 2.165]} />
          <meshBasicMaterial map={screen.tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Phone() {
  const draw = useCallback((c: CanvasRenderingContext2D) => {
    const g = c.createLinearGradient(0, 0, 400, 860);
    g.addColorStop(0, "#5d3102"); g.addColorStop(0.55, "#082119"); g.addColorStop(1, "#051711");
    c.fillStyle = g; c.fillRect(0, 0, 400, 860);
    c.fillStyle = "#faefe4"; c.font = "300 74px 'Newsreader Variable', Georgia, serif";
    c.fillText("Sania", 40, 500); c.fillText("Fida", 40, 578);
    c.fillStyle = "#f4d7b7"; c.font = "26px 'Instrument Sans Variable', sans-serif";
    ["Full-Stack", "Mobile App", "Game Developer"].forEach((t, i) => c.fillText(t, 42, 650 + i * 40));
    c.fillStyle = "#000"; c.beginPath(); c.roundRect(140, 22, 120, 34, 17); c.fill();
  }, []);
  const screen = useCanvasTexture(400, 860, draw);
  return (
    <group>
      <Box size={[0.8, 1.66, 0.085]} radius={0.04}><Metal color="#8f9081" rough={0.26} /></Box>
      <Box size={[0.765, 1.625, 0.01]} position={[0, 0, 0.04]}><Gloss /></Box>
      <mesh position={[0, 0, 0.047]}><planeGeometry args={[0.73, 1.57]} /><meshBasicMaterial map={screen.tex} toneMapped={false} /></mesh>
    </group>
  );
}

function Slate({ label, items, ...props }: { label: string; items: string; position: [number, number, number]; rotation: [number, number, number] }) {
  const draw = useCallback((c: CanvasRenderingContext2D) => {
    c.fillStyle = "#fbf2e8"; c.font = "500 60px 'Newsreader Variable', Georgia, serif"; c.fillText(label, 40, 92);
    c.fillStyle = "#ebd5be"; c.font = "600 32px 'Instrument Sans Variable', sans-serif"; c.fillText(items, 42, 150);
  }, [label, items]);
  const tex = useCanvasTexture(520, 200, draw).tex;
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    const t = bus.reduced ? 0 : clock.elapsedTime;
    ref.current.position.y = props.position[1] + Math.sin(t * 0.5 + props.position[0]) * 0.05;
    ref.current.position.x = props.position[0] + bus.px * 0.14;
  });
  return (
    <group ref={ref} position={props.position} rotation={props.rotation}>
      <Box size={[1.4, 0.55, 0.035]} radius={0.017}><Pane color="#15382b" opacity={0.94} /></Box>
      <mesh position={[0, 0, 0.022]}><planeGeometry args={[1.35, 0.52]} /><meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} /></mesh>
    </group>
  );
}

export default function Workspace() {
  const rig = useRef<THREE.Group>(null!);
  useFrame(({ clock }, dt) => {
    const k = 1 - Math.pow(0.04, dt);
    const drift = bus.reduced ? 0 : Math.sin(clock.elapsedTime * 0.23) * 0.07;
    // camera-like move: orbit with the pointer, rise and turn as the hero scrolls away
    rig.current.rotation.y += (-0.42 + drift + bus.px * 0.16 + bus.hero * 0.7 - rig.current.rotation.y) * k;
    rig.current.rotation.x += (0.3 - bus.py * 0.07 + bus.hero * 0.35 - rig.current.rotation.x) * k;
    rig.current.scale.setScalar(1 + bus.hero * 0.12);
  });
  return (
    <group ref={rig} rotation={[0.3, -0.42, 0]}>
      <group position={[0, -0.75, 0]}>
        {/* stone plinth */}
        <mesh position={[0, -0.22, 0]}><cylinderGeometry args={[2.75, 2.82, 0.3, 96]} /><meshStandardMaterial color="#133629" roughness={0.5} metalness={0.35} /></mesh>
        <mesh position={[0, -0.066, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[2.68, 2.7, 128]} /><Metal color="#ca7a21" /></mesh>
        <Shadow size={[5.2, 3.9]} position={[0, -0.064, 0]} opacity={0.75} />
        <Laptop />
        <group position={[2.05, 0.77, 0.75]} rotation={[-0.08, -0.45, -0.04]}><Phone /></group>
        <Shadow size={[1.2, 0.7]} position={[2.05, -0.062, 0.75]} />
        <mesh position={[-2.02, 0.17, 0.95]}><sphereGeometry args={[0.23, 48, 48]} /><Metal color="#bcab9b" rough={0.12} /></mesh>
        <Shadow size={[0.9, 0.9]} position={[-2.02, -0.061, 0.95]} />
      </group>
      <Slate label="Mobile" items="Flutter, Java, Android" position={[-1.72, 1.12, 0.2]} rotation={[0, 0.35, 0]} />
      <Slate label="Back end" items="Laravel, PHP, Supabase" position={[1.85, 1.6, -0.9]} rotation={[0, -0.2, 0]} />
    </group>
  );
}
