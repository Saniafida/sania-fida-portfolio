"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { bus } from "@/lib/bus";
import { experience } from "@/lib/content";
import Head from "./Head";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (bus.reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".beam", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "ol", start: "top 75%", end: "bottom 60%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".role").forEach((el) => {
        gsap.fromTo(el, { rotateX: 14, y: 40, opacity: 1 }, { rotateX: 0, y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 94%", end: "top 68%", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section id="experience" ref={root} className="shell relative py-12 lg:py-16">
      <Head title="Experience">App development, university teaching, national assessment and full-stack work.</Head>
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
      <div className="hidden lg:col-span-4 lg:block"><div data-stage="experience" className="sticky top-28 h-[26rem]" /></div>
      <ol className="relative lg:col-span-8">
        <span className="absolute bottom-0 left-0 top-0 w-px bg-line" aria-hidden />
        <span className="beam absolute bottom-0 left-0 top-0 w-px origin-top bg-lavender" aria-hidden />
        {experience.map((e) => (
          <li key={e.title} className="relative pb-5 pl-6 [perspective:1200px] last:pb-0 sm:pl-10">
            <span className="absolute left-0 top-10 h-px w-4 bg-lavender sm:w-7" aria-hidden />
            <div className="role glass origin-top rounded-2xl p-6 sm:p-8">
              {e.period && <p className="mb-1 text-sm text-mist">{e.period}</p>}
              <h3 className="font-display text-3xl font-medium">{e.title}</h3>
              <p className="mt-1 text-lavender">{e.place}</p>
              <p className="mt-3 max-w-xl text-mist">{e.text}</p>
            </div>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
