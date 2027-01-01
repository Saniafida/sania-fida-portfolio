"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { projects, type Project } from "@/lib/content";
import { scroller } from "@/lib/scroll";
import Cover from "./Cover";
import Head from "./Head";
import { Tilt } from "./ui";

function Detail({ p, onClose, onStep }: { p: Project; onClose: () => void; onStep: (d: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    scroller.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    box.current?.focus();
    return () => { scroller.lenis?.start(); document.documentElement.style.overflow = ""; before?.focus({ preventScroll: true }); };
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "Tab") {
        const f = box.current!.querySelectorAll<HTMLElement>("a,button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, onStep]);
  const facts = [["My role", p.role], ["Built with", p.stack]].filter(([, v]) => v);
  return createPortal(
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={p.name} data-lenis-prevent
        initial={{ y: 60, rotateX: 18, scale: 0.94 }} animate={{ y: 0, rotateX: 0, scale: 1 }} exit={{ y: 40, scale: 0.96 }} transition={{ type: "spring", damping: 24, stiffness: 220 }}
        className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-navy outline-none" onClick={(e) => e.stopPropagation()}>
        <div className="aspect-[3/2] max-h-[45svh] w-full rounded-t-3xl"><Cover project={p} /></div>
        <div className="p-6 sm:p-9">
          <p className="text-lavender">{p.kind}</p>
          <h3 className="font-display text-4xl font-medium">{p.name}</h3>
          <p className="mt-3 max-w-2xl text-lg text-mist">{p.summary}</p>
          {facts.length ? (
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">{facts.map(([k, v]) => (<div key={k}><dt className="text-sm text-lavender">{k}</dt><dd>{v}</dd></div>))}</dl>
          ) : (<p className="mt-4 text-sm text-mist">Screenshots and a full write-up are coming soon.</p>)}
          <div className="mt-8 flex flex-wrap gap-3">
            {p.link && <a className="btn btn-primary" href={p.link} target="_blank" rel="noreferrer">Open project</a>}
            <button className="btn btn-ghost" onClick={() => onStep(-1)}>Previous</button>
            <button className="btn btn-ghost" onClick={() => onStep(1)}>Next</button>
            <button className="btn btn-ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const [close, step] = useRef([
    () => setOpen(null),
    (d: number) => setOpen((n) => (n === null ? n : (n + d + projects.length) % projects.length)),
  ] as const).current;

  return (
    <section id="projects" className="shell relative py-12 lg:py-16">
      <Head title="Projects">Games, a security system and mobile applications. Open a project for its details.</Head>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-6">
        {projects.map((p, i) => (
          <li key={p.id} className={`${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "col-span-2" : ""}`}>
            <Tilt className="h-full">
              <button onClick={() => setOpen(i)} aria-label={`View details of ${p.name}`} className="tilt-face card group relative flex h-full w-full flex-col overflow-hidden rounded-2xl text-left">
                <span className={`block w-full overflow-hidden ${i === 4 ? "aspect-[3/2]" : "aspect-[4/3] sm:aspect-[3/2]"}`}><Cover project={p} /></span>
                <span className="flex grow flex-col border-t border-line p-3 sm:p-6">
                  <span className="font-display text-xl font-medium leading-tight sm:text-3xl">{p.name}</span>
                  <span className="mt-1 text-sm text-lavender sm:text-sm">{p.kind}</span>
                  <span className="mt-3 hidden text-[0.95rem] text-mist sm:block">{p.summary}</span>
                  <span className="mt-auto hidden pt-4 text-sm font-semibold underline decoration-line underline-offset-[6px] group-hover:decoration-lavender sm:block">View details</span>
                </span>
              </button>
            </Tilt>
          </li>
        ))}
      </ul>
      <AnimatePresence>{open !== null && <Detail key="detail" p={projects[open]} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  );
}
