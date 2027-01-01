"use client";
import { useRef, useState } from "react";
import { bus } from "@/lib/bus";
import { skills } from "@/lib/content";
import Head from "./Head";

export default function Skills() {
  const [sel, setSel] = useState(0);
  const drag = useRef<number | null>(null);
  const pick = (i: number) => { const n = (i + skills.length) % skills.length; setSel(n); bus.skill = n; bus.spin = 0; };
  const release = () => { drag.current = null; bus.spin = 0; };
  return (
    <section id="skills" className="shell relative py-12 lg:py-16">
      <Head title="Skills">My stack, layer by layer. Choose a skill to draw its layer out, or drag the model to turn it.</Head>
      <div className="mt-6 grid items-center gap-2 lg:gap-6 lg:grid-cols-12">
        <ul className="order-2 lg:order-1 lg:col-span-5">
          {skills.map((s, i) => (
            <li key={s.id} className="border-b border-line">
              <button onClick={() => pick(i)} aria-pressed={sel === i} className="group flex w-full items-baseline gap-4 py-4 text-left text-mist transition-colors hover:text-fg aria-pressed:text-fg">
                <span className={`h-px shrink-0 self-center transition-all duration-500 ${sel === i ? "w-10 bg-lavender" : "w-4 bg-line group-hover:w-7"}`} />
                <span className="min-w-0">
                  <span className="block font-display text-2xl font-medium sm:text-[1.7rem]">{s.name}</span>
                  <span className={`grid transition-all duration-500 ${sel === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden text-base text-mist">{s.line}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div
          data-stage="skills" data-hover aria-hidden
          className="order-1 h-[40svh] min-h-72 w-full cursor-grab touch-pan-y select-none active:cursor-grabbing lg:order-2 lg:col-span-7 lg:h-[33rem]"
          onPointerDown={(e) => { drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (drag.current !== null) bus.spin = Math.max(-1.2, Math.min(1.2, (e.clientX - drag.current) / 180)); }}
          onPointerUp={release} onPointerCancel={release}
        />
      </div>
    </section>
  );
}
