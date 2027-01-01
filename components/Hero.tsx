"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { bus } from "@/lib/bus";
import { roles, title } from "@/lib/content";
import { goTo } from "@/lib/scroll";
import { Magnetic } from "./ui";

export default function Hero() {
  const [i, setI] = useState(0);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2800);
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({ trigger: root.current, start: "top top", end: "bottom top", onUpdate: (s) => (bus.hero = bus.reduced ? 0 : s.progress) });
    return () => { clearInterval(t); st.kill(); };
  }, []);
  return (
    <section id="home" ref={root} className="shell relative grid min-h-[min(100svh,50rem)] content-center items-center gap-y-4 pb-8 pt-24 lg:grid-cols-12">
      <div data-stage="hero" className="h-[32svh] min-h-56 w-full lg:order-2 lg:col-span-7 lg:-ml-6 lg:h-[min(76svh,40rem)]" />
      <div className="relative lg:order-1 lg:col-span-5">
        <div className="flex items-center gap-3">
          <img src="/art/sania.webp" alt="" width={800} height={800} className="size-12 rounded-full border border-line object-cover object-top" />
          <div>
            <p className="font-semibold">Hi, I&apos;m Sania Fida</p>
            <p className="text-sm text-mist">{title}</p>
          </div>
        </div>
        <h1 className="mt-7 font-display text-[clamp(2.6rem,4.6vw,4.1rem)] font-medium leading-[1.02] tracking-[-0.022em]">
          Building Digital Experiences Beyond Imagination.
        </h1>
        <p className="mt-6 max-w-md text-mist">
          I develop full-stack web products, Flutter and Android apps, and mobile games, taking an idea from the first screen to the server behind it.
        </p>
        <p className="mt-5 flex h-7 items-center gap-3 overflow-hidden text-lavender" aria-label={roles.join(", ")}>
          <span className="h-px w-10 bg-lavender/50" aria-hidden />
          <span aria-hidden>
            <AnimatePresence mode="wait">
              <motion.span key={roles[i]} className="block" initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -22, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                {roles[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic className="btn btn-primary" onClick={() => goTo("projects")}>Explore My Work</Magnetic>
          <Magnetic className="btn btn-ghost" onClick={() => goTo("contact")}>Contact Me</Magnetic>
        </div>
      </div>
    </section>
  );
}
