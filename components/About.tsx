"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { bus } from "@/lib/bus";
import Head from "./Head";
import { Tilt } from "./ui";

const chapters = [
  { title: "It starts with computer science.", text: "I'm a Computer Science graduate. That foundation is how I break a problem into parts before writing a line of code." },
  { title: "Then it takes structure.", text: "As a developer I work across web, mobile and games: interfaces, back ends, APIs and the testing that keeps them honest." },
  { title: "And it becomes a product.", text: "I care most about building innovative digital products that people can pick up, understand and enjoy using." },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (bus.reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".portrait img", { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: { trigger: ".portrait", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".chapter").forEach((el) => {
        gsap.fromTo(el, { y: 36, opacity: 1 }, { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 94%", end: "top 70%", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section id="about" ref={root} className="shell relative py-12 lg:py-16">
      <Head title="About me">A Computer Science graduate who builds for the web, phones and games, and teaches what she practises.</Head>
      <div className="mt-9 grid gap-10 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <div data-stage="about" className="pointer-events-none absolute inset-0" />
          <Tilt className="relative mx-auto max-w-[23rem]">
            <figure className="portrait glass rounded-[1.25rem] p-3">
              <div className="overflow-hidden rounded-xl"><img src="/art/sania.webp" alt="Sania Fida" width={800} height={800} className="aspect-[4/5] w-full object-cover" /></div>
              <figcaption className="flex justify-between px-2 pb-1 pt-4 text-sm"><span className="font-display text-xl">Sania Fida</span><span className="self-end text-mist">Developer and educator</span></figcaption>
            </figure>
          </Tilt>
        </div>
        <ol className="self-center lg:col-span-6 lg:col-start-7">
          {chapters.map((c) => (
            <li key={c.title} className="chapter border-b border-line py-6 first:pt-0 last:border-0">
              <h3 className="font-display text-3xl font-medium leading-tight sm:text-[2.4rem]">{c.title}</h3>
              <p className="mt-3 max-w-lg text-mist">{c.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
