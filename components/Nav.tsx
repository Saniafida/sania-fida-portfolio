"use client";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { goTo } from "@/lib/scroll";
import { setDark, useDark } from "@/lib/theme";

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const dark = useDark();
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { io.disconnect(); window.removeEventListener("keydown", esc); };
  }, []);
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); goTo(id); };
  return (
    <header className="fixed inset-x-0 top-[env(safe-area-inset-top,0px)] z-40 px-4 pt-3 sm:px-6">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-[env(safe-area-inset-top,0px)] h-0.5 origin-left bg-lavender/70" />
      <nav aria-label="Main" className="glass nav-bar mx-auto flex max-w-6xl items-center justify-between rounded-2xl py-2 pl-5 pr-2">
        <a href="#home" onClick={go("home")} className="font-display text-xl">Sania Fida</a>
        <ul className="hidden items-center gap-0.5 lg:flex">
          {nav.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={go(id)} aria-current={active === id ? "true" : undefined} className="relative block rounded-xl px-3.5 py-2 text-[0.95rem] font-medium text-mist transition-colors hover:text-fg aria-[current]:text-fg">
                {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-xl bg-violet/20 ring-1 ring-line" />}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
        <button onClick={() => setDark(!dark)} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} className="grid size-9 place-items-center rounded-xl border border-line">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" /></> : <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />}
          </svg>
        </button>
        <button className="rounded-xl bg-violet/20 px-4 py-2 text-sm lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="menu" initial={{ opacity: 0, y: -10, rotateX: -20 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -10 }} className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-ink/95 p-3 backdrop-blur-xl lg:hidden">
            {nav.map(([id, label]) => (<li key={id}><a href={`#${id}`} onClick={go(id)} className="block rounded-2xl px-4 py-3 font-display text-xl active:bg-violet/30">{label}</a></li>))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
