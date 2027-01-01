"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { bus } from "@/lib/bus";
import { Metal, Pane } from "./parts";

/** Contact object: interlocking machined rings around a glass core. Turns faster while you write. */
export default function Emblem() {
  const rings = useRef<(THREE.Group | null)[]>([]);
  const all = useRef<THREE.Group>(null!);
  const speed = useRef(0.18);
  useFrame(({ clock }, dt) => {
    speed.current += ((bus.writing ? 0.7 : 0.18) - speed.current) * (1 - Math.pow(0.1, dt));
    const since = (performance.now() - bus.sentAt) / 1000;
    const pulse = bus.sentAt && since < 2 ? Math.sin((since / 2) * Math.PI) : 0;
    if (!bus.reduced) rings.current.forEach((g, i) => g && (g.rotation[i % 2 ? "x" : "y"] += dt * speed.current * (1 + i * 0.4) + pulse * dt * 5));
    all.current.rotation.set(-bus.py * 0.25, bus.px * 0.4, 0);
    all.current.position.y = bus.reduced ? 0 : Math.sin(clock.elapsedTime * 0.6) * 0.08;
    all.current.scale.setScalar(1 + pulse * 0.12);
  });
  const color = ["#da9d59", "#8a4903", "#637668"];
  return (
    <group ref={all}>
      {[1.75, 1.38, 1.02].map((r, i) => (
        <group key={r} ref={(g) => { rings.current[i] = g; }} rotation={[i * 0.9 + 0.4, i * 0.7, 0]}>
          <mesh><torusGeometry args={[r, 0.085, 32, 160]} /><Metal color={color[i]} rough={0.2} /></mesh>
        </group>
      ))}
      <mesh><icosahedronGeometry args={[0.6, 0]} /><Pane opacity={0.5} /></mesh>
      <mesh><icosahedronGeometry args={[0.3, 0]} /><Metal color="#f0d9c2" rough={0.15} /></mesh>
    </group>
  );
}
