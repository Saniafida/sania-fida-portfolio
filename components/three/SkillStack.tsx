"use client";
import { useFrame } from "@react-three/fiber";
import { useCallback, useRef } from "react";
import * as THREE from "three";
import { bus } from "@/lib/bus";
import { skills } from "@/lib/content";
import { Box, Metal, Pane, Shadow, useCanvasTexture } from "./parts";

/** The tech stack as an actual stack: one glass layer per skill. The chosen one slides out. */
function Layer({ i }: { i: number }) {
  const ref = useRef<THREE.Group>(null!);
  const body = useRef<THREE.MeshStandardMaterial>(null!);
  const label = useRef<THREE.MeshBasicMaterial>(null!);
  const draw = useCallback((c: CanvasRenderingContext2D) => {
    c.fillStyle = "#fbf2e8"; c.font = "500 86px 'Newsreader Variable', Georgia, serif";
    c.textBaseline = "middle"; c.fillText(skills[i].name, 40, 70, 940);
  }, [i]);
  const tex = useCanvasTexture(1024, 140, draw).tex;
  useFrame((_, dt) => {
    const k = 1 - Math.pow(0.008, dt);
    const picked = bus.skill === i;
    const above = i < bus.skill;
    const y = ((skills.length - 1) / 2 - i) * 0.4 + (above ? 0.34 : picked ? 0 : -0.16)
      - ((skills.length - 1) / 2 - bus.skill) * 0.18; // keeps the chosen layer near the middle
    ref.current.position.y += (y - ref.current.position.y) * k;
    ref.current.position.z += ((picked ? 0.75 : 0) - ref.current.position.z) * k;
    body.current.color.lerp(TMP.set(picked ? "#b66711" : "#113227"), k);
    label.current.opacity += ((picked ? 1 : 0) - label.current.opacity) * k;
  });
  return (
    <group ref={ref}>
      <Box size={[3.3, 0.11, 2.1]} radius={0.05}><meshStandardMaterial ref={body} color="#113227" metalness={0.85} roughness={0.28} /></Box>
      <Box size={[3.18, 0.02, 1.98]} radius={0.008} position={[0, 0.072, 0]}><Pane opacity={0.14} /></Box>
      <mesh position={[0, 0.087, 0.68]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.1, 0.424]} />
        <meshBasicMaterial ref={label} map={tex} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      <Box size={[0.34, 0.03, 0.04]} position={[1.3, 0, 1.055]}><Metal color="#f5e1cc" /></Box>
    </group>
  );
}
const TMP = new THREE.Color();

export default function SkillStack() {
  const rig = useRef<THREE.Group>(null!);
  useFrame(({ clock }, dt) => {
    const k = 1 - Math.pow(0.02, dt);
    const drift = bus.reduced ? 0 : Math.sin(clock.elapsedTime * 0.3) * 0.08;
    rig.current.rotation.y += (-0.55 + drift + bus.spin + bus.px * 0.18 - rig.current.rotation.y) * k;
    rig.current.rotation.x += (0.52 - bus.py * 0.08 - rig.current.rotation.x) * k;
  });
  return (
    <group ref={rig} rotation={[0.52, -0.55, 0]}>
      {skills.map((s, i) => <Layer key={s.id} i={i} />)}
      <Shadow size={[5.4, 4]} position={[0, -1.75, 0]} opacity={0.5} />
    </group>
  );
}
