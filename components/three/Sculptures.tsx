"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { bus } from "@/lib/bus";
import { Box, Pane, Shadow } from "./parts";

const Copper = ({ rough = 0.18 }: { rough?: number }) => <meshStandardMaterial color="#d98a3a" metalness={1} roughness={rough} />;
const Pearl = () => <meshPhysicalMaterial color="#f3d2af" metalness={0.25} roughness={0.2} clearcoat={1} clearcoatRoughness={0.05} iridescence={0.6} />;
const Lacquer = () => <meshPhysicalMaterial color="#1f5a45" metalness={0.4} roughness={0.18} clearcoat={1} />;

/** Slow float plus a lean toward the pointer, shared by every sculpture. */
function Drift({ children, phase = 0, amount = 0.1, ...props }: { children: React.ReactNode; phase?: number; amount?: number; position?: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!);
  const base = props.position ?? [0, 0, 0];
  useFrame(({ clock }) => {
    const t = bus.reduced ? 0 : clock.elapsedTime;
    ref.current.position.set(base[0] + bus.px * amount, base[1] + Math.sin(t * 0.7 + phase) * amount + bus.py * amount * 0.6, base[2]);
    ref.current.rotation.set(Math.sin(t * 0.3 + phase) * 0.15 - bus.py * 0.2, bus.px * 0.35 + Math.sin(t * 0.25 + phase) * 0.25, 0);
  });
  return <group ref={ref}>{children}</group>;
}

/** Pearls and rings floating at given points. */
export function Pearls({ spots }: { spots: [number, number, number, number, "pearl" | "copper" | "glass" | "ring"][] }) {
  return (
    <group>
      {spots.map(([x, y, z, r, kind], i) => (
        <Drift key={i} position={[x, y, z]} phase={i * 1.7} amount={0.08 + r * 0.1}>
          {kind === "ring" ? (
            <mesh rotation={[1.1, 0.4 * i, 0]}><torusGeometry args={[r, r * 0.09, 24, 96]} /><Copper /></mesh>
          ) : (
            <mesh><sphereGeometry args={[r, 48, 48]} />{kind === "pearl" ? <Pearl /> : kind === "copper" ? <Copper /> : <Pane color="#f3d2af" opacity={0.35} />}</mesh>
          )}
        </Drift>
      ))}
    </group>
  );
}

/** Experience: a continuous copper knot, one path through several roles. */
export function Knot() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => { if (!bus.reduced) ref.current.rotation.z += dt * 0.18; });
  return (
    <group>
      <Drift amount={0.12}>
        <mesh ref={ref}><torusKnotGeometry args={[1.15, 0.27, 240, 40, 2, 3]} /><Copper rough={0.22} /></mesh>
      </Drift>
      <Pearls spots={[[-1.7, 1.5, 0.2, 0.22, "pearl"], [1.6, -1.6, 0.6, 0.3, "glass"], [1.75, 1.2, -0.4, 0.13, "copper"]]} />
    </group>
  );
}

function Book({ y, w, turn, children }: { y: number; w: number; turn: number; children: React.ReactNode }) {
  return (
    <group position={[0, y, 0]} rotation={[0, turn, 0]}>
      {[0.16, -0.16].map((dy) => <Box key={dy} size={[w, 0.07, 1.8]} radius={0.03} position={[0, dy, 0]}>{children}</Box>)}
      <Box size={[0.1, 0.39, 1.8]} radius={0.04} position={[-w / 2 + 0.05, 0, 0]}>{children}</Box>
      <Box size={[w - 0.14, 0.26, 1.7]} position={[0.03, 0, 0]}><meshStandardMaterial color="#f8eadc" roughness={0.75} /></Box>
    </group>
  );
}

/** Education: bound books and a mortarboard. */
export function Books() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }, dt) => {
    const drift = bus.reduced ? 0 : Math.sin(clock.elapsedTime * 0.35) * 0.2;
    ref.current.rotation.y += (-0.55 + drift + bus.px * 0.4 - ref.current.rotation.y) * (1 - Math.pow(0.05, dt));
  });
  return (
    <group rotation={[0.38, 0, 0]}>
      <group ref={ref}>
        <Book y={-0.95} w={2.7} turn={-0.08}><Lacquer /></Book>
        <Book y={-0.54} w={2.45} turn={0.14}><Copper rough={0.32} /></Book>
        <Book y={-0.13} w={2.25} turn={-0.04}><Lacquer /></Book>
        <mesh position={[0, 0.32, 0]}><cylinderGeometry args={[0.55, 0.62, 0.42, 48]} /><Lacquer /></mesh>
        <Box size={[1.75, 0.09, 1.75]} radius={0.03} position={[0, 0.58, 0]} rotation={[0, 0.78, 0]}><Lacquer /></Box>
        <mesh position={[0, 0.66, 0]}><sphereGeometry args={[0.09, 24, 24]} /><Copper /></mesh>
        <mesh position={[0.52, 0.65, 0.3]} rotation={[0, -0.52, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, 1.2, 12]} /><Copper /></mesh>
        <mesh position={[1.04, 0.3, 0.6]}><cylinderGeometry args={[0.022, 0.022, 0.7, 12]} /><Copper /></mesh>
        <mesh position={[1.04, -0.12, 0.6]}><coneGeometry args={[0.12, 0.32, 24]} /><Copper rough={0.4} /></mesh>
      </group>
      <Shadow size={[4.2, 3.2]} position={[0, -1.19, 0]} opacity={0.55} />
      <Pearls spots={[[-1.9, 0.8, 0.2, 0.18, "pearl"], [1.8, 1.25, -0.3, 0.45, "ring"]]} />
    </group>
  );
}
