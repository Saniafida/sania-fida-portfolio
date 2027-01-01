"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

/** Button or link that leans toward the pointer. */
export function Magnetic({ children, className = "", ...props }: { children: React.ReactNode; className?: string; href?: string; onClick?: (e: React.MouseEvent) => void; type?: "submit" | "button"; disabled?: boolean; target?: string; rel?: string }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.3);
    y.set((e.clientY - r.top - r.height / 2) * 0.4);
  };
  const Tag = (props.href ? motion.a : motion.button) as typeof motion.button;
  return (
    <Tag {...(props as object)} className={className} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }} whileTap={{ scale: 0.96 }}>
      {children}
    </Tag>
  );
}

/** Tilts its content in 3D under the pointer and moves a soft glare with it. */
export function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const set = (rx: number, ry: number, gx: number, gy: number) => {
    const s = ref.current!.style;
    s.setProperty("--rx", `${rx}deg`); s.setProperty("--ry", `${ry}deg`);
    s.setProperty("--gx", `${gx}%`); s.setProperty("--gy", `${gy}%`);
  };
  return (
    <div className={`[perspective:1200px] ${className}`}>
      <div
        ref={ref}
        className="tilt h-full w-full"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          set((0.5 - py) * 6, (px - 0.5) * 8, px * 100, py * 100);
        }}
        onPointerLeave={() => set(0, 0, 50, 50)}
      >
        {children}
      </div>
    </div>
  );
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as Element;
      ring.current!.dataset.hover = String(!!t.closest("a,button,[data-hover]"));
      ring.current!.dataset.text = String(!!t.closest("input,textarea"));
    };
    const tick = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      dot.current!.style.transform = `translate(${x}px,${y}px)`;
      ring.current!.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); document.documentElement.classList.remove("has-cursor"); };
  }, []);
  return (<div aria-hidden><div ref={ring} className="cursor-ring" /><div ref={dot} className="cursor-dot" /></div>);
}
