"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { bus } from "@/lib/bus";
import { useDark } from "@/lib/theme";
import Workspace from "./Workspace";
import SkillStack from "./SkillStack";
import Emblem from "./Emblem";
import { Books, Knot, Pearls } from "./Sculptures";

/**
 * One fixed canvas for the whole page. Each scene follows a DOM element marked
 * data-stage="name", so layout stays in CSS and only one WebGL context exists.
 */
function Anchor({ name, w, h, children }: { name: string; w: number; h: number; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null!);
  const el = useRef<HTMLElement | null>(null);
  useFrame(({ viewport, size }) => {
    el.current ??= document.querySelector<HTMLElement>(`[data-stage="${name}"]`);
    if (!el.current) return;
    const r = el.current.getBoundingClientRect();
    const on = r.bottom > -150 && r.top < size.height + 150 && r.width > 0;
    group.current.visible = on;
    if (!on) return;
    const unit = viewport.height / size.height;
    group.current.position.set((r.left + r.width / 2 - size.width / 2) * unit, -(r.top + r.height / 2 - size.height / 2) * unit, 0);
    group.current.scale.setScalar(Math.min(r.width / w, r.height / h) * unit);
  });
  return <group ref={group} visible={false}>{children}</group>;
}

/** A photographic studio (softboxes in a dark room) used for all reflections. */
function Studio({ intensity }: { intensity: number }) {
  const { gl, scene } = useThree();
  useEffect(() => {
    const room = new THREE.Scene();
    room.background = new THREE.Color("#061a13");
    const box = (color: string, power: number, w: number, h: number, pos: [number, number, number]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
      m.position.set(...pos); m.lookAt(0, 0, 0); room.add(m);
    };
    box("#fbf1e7", 4, 8, 3, [0, 7, 2]);
    box("#ffffff", 2.2, 2, 8, [-7, 2, 3]);
    box("#d9801f", 3, 1.2, 9, [7, 1, -2]);
    box("#d99a55", 2, 6, 1, [0, 1, -8]);
    box("#f4dec7", 0.7, 10, 4, [2, 0, 9]);
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(room, 0.02).texture;
    scene.environment = env;
    return () => { env.dispose(); pmrem.dispose(); };
  }, [gl, scene]);
  useEffect(() => { scene.environmentIntensity = intensity; }, [scene, intensity]);
  return null;
}

/** A few slow motes of dust in the light. */
function Dust({ count, color }: { count: number; color: string }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useRef<Float32Array>(undefined);
  positions.current ??= Float32Array.from({ length: count * 3 }, (_, i) => (Math.random() - 0.5) * [18, 12, 6][i % 3]);
  useFrame((_, dt) => {
    if (bus.reduced) return;
    ref.current.rotation.y += dt * 0.008;
    ref.current.position.y = ((window.scrollY / window.innerHeight) * 0.3 % 2) - 1;
    ref.current.position.x += (-bus.px * 0.2 - ref.current.position.x) * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions.current, 3]} /></bufferGeometry>
      <pointsMaterial size={0.016} color={color} transparent opacity={0.2} depthWrite={false} />
    </points>
  );
}

export default function Stage({ small }: { small: boolean }) {
  const dark = useDark();
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <Canvas camera={{ position: [0, 0, 14], fov: 26 }} dpr={[1, small ? 1.6 : 1.8]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <Studio intensity={dark ? 1.45 : 1.4} />
        <ambientLight intensity={dark ? 0.2 : 0.6} />
        <directionalLight position={[-4, 6, 6]} intensity={2} color="#fbf1e6" />
        <directionalLight position={[6, 2, -3]} intensity={1.6} color="#c9791f" />
        <Dust count={small ? 80 : 200} color={dark ? "#f4d7b7" : "#b1620d"} />
        <Anchor name="hero" w={5.25} h={3.9}>
          <Workspace />
          <Pearls spots={[[-2.35, -1.75, 0.6, 0.18, "pearl"], [2.75, 0.55, 0.2, 0.15, "copper"], [-1.2, 2.0, -0.8, 0.12, "pearl"], [-2.2, 1.85, -1, 0.34, "ring"], [2.55, -1.55, 1, 0.16, "glass"]]} />
        </Anchor>
        <Anchor name="about" w={4.4} h={5}>
          <Pearls spots={[[-2.2, 1.9, -0.5, 0.48, "ring"], [2.35, 1.1, -0.6, 0.34, "pearl"], [-2.35, -1.2, -0.4, 0.24, "copper"], [2.15, -2, -0.3, 0.55, "glass"]]} />
        </Anchor>
        <Anchor name="experience" w={4.2} h={4.4}><Knot /></Anchor>
        <Anchor name="education" w={4.6} h={3.4}><Books /></Anchor>
        <Anchor name="skills" w={5} h={5.6}><SkillStack /></Anchor>
        <Anchor name="contact" w={4} h={3.9}><Emblem /></Anchor>
      </Canvas>
    </div>
  );
}
