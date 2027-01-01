"use client";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Component, lazy, Suspense, useEffect, useState } from "react";
import { bus } from "@/lib/bus";
import { scroller } from "@/lib/scroll";
import { initTheme } from "@/lib/theme";
import About from "./About";
import Contact from "./Contact";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Nav from "./Nav";
import Projects from "./Projects";
import Skills from "./Skills";
import { Cursor } from "./ui";

// Three.js is split into its own chunk so text appears before the 3D loads.
const Stage = lazy(() => import("./three/Stage"));

/** If WebGL is unavailable the page still works, just without the 3D layer. */
class Safe extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Portfolio() {
  const [env, setEnv] = useState<{ small: boolean } | null>(null);
  const [intro, setIntro] = useState(true);

  useEffect(() => {
    bus.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    initTheme();
    setEnv({ small: window.matchMedia("(max-width: 800px)").matches });
    const t = setTimeout(() => setIntro(false), bus.reduced ? 0 : 900);
    const move = (e: PointerEvent) => { bus.px = (e.clientX / window.innerWidth) * 2 - 1; bus.py = -((e.clientY / window.innerHeight) * 2 - 1); };
    window.addEventListener("pointermove", move, { passive: true });

    gsap.registerPlugin(ScrollTrigger);
    let tick: ((time: number) => void) | null = null;
    if (!bus.reduced) {
      const lenis = new Lenis({ duration: 1.1 });
      scroller.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      clearTimeout(t);
      window.removeEventListener("pointermove", move);
      if (tick) gsap.ticker.remove(tick);
      scroller.lenis?.destroy(); scroller.lenis = null;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="aurora" aria-hidden />
      {env && <Safe><Suspense fallback={null}><Stage small={env.small} /></Suspense></Safe>}
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Cursor />
      <AnimatePresence>
        {intro && (
          <motion.div key="intro" className="intro fixed inset-0 z-[60] grid place-items-center bg-ink" exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <span className="font-display text-4xl font-medium">Sania Fida</span>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
