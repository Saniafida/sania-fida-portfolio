"use client";
import { useState } from "react";
import { bus } from "@/lib/bus";
import { contact } from "@/lib/content";
import { goTo } from "@/lib/scroll";
import { Magnetic } from "./ui";

const links = [
  { label: "Email", value: contact.email, href: contact.email && `mailto:${contact.email}` },
  { label: "LinkedIn", value: contact.linkedin, href: contact.linkedin },
  { label: "GitHub", value: contact.github, href: contact.github },
];

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    if (get("company")) return; // honeypot
    if (!get("name") || !/^\S+@\S+\.\S+$/.test(get("email")) || !get("message"))
      return setStatus("Add your name, a valid email address and a message.");
    if (contact.formEndpoint) {
      setBusy(true); setStatus("Sending your message…");
      try {
        const res = await fetch(contact.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
        if (!res.ok) throw new Error();
        bus.sentAt = performance.now(); form.reset(); setStatus("Message sent. Thank you.");
      } catch { setStatus("The message didn't send. Check your connection and try again."); }
      finally { setBusy(false); }
    } else if (contact.email) {
      bus.sentAt = performance.now();
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Portfolio message from ${get("name")}`)}&body=${encodeURIComponent(`${get("message")}\n\nReply to: ${get("email")}`)}`;
      setStatus("Your email app should open with the message ready to send.");
    } else {
      setStatus("This form isn't connected yet, so nothing was sent.");
    }
  }

  return (
    <section id="contact" className="shell relative pb-8 pt-12 lg:pt-16">
      <div className="border-t border-line pt-6">
        <h2 className="max-w-4xl font-display text-[clamp(3rem,7.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.025em]">Let&apos;s build something.</h2>
      </div>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div data-stage="contact" className="h-64 w-full sm:h-80" />
          <ul className="mt-6 border-t border-line">
            {links.map((l) => (
              <li key={l.label} className="border-b border-line">
                {l.href ? (
                  <a className="flex flex-wrap justify-between gap-2 py-4 transition-colors hover:text-lavender" href={l.href} {...(l.label === "Email" ? {} : { target: "_blank", rel: "noreferrer" })}>
                    <span className="font-display text-2xl font-medium">{l.label}</span><span className="break-all text-mist">{l.value.replace(/^https?:\/\/(www\.)?/, "")}</span>
                  </a>
                ) : (
                  <p className="flex flex-wrap justify-between gap-2 py-4"><span className="font-display text-2xl font-medium">{l.label}</span><span className="text-mist">Coming soon</span></p>
                )}
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={send} noValidate className="glass grid gap-5 rounded-2xl p-6 sm:p-10 lg:col-span-6 lg:col-start-7"
          onFocus={() => (bus.writing = true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) bus.writing = false; }}>
          <label className="field">Your name<input name="name" autoComplete="name" required /></label>
          <label className="field">Your email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="field">Message<textarea name="message" rows={5} required /></label>
          <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <Magnetic type="submit" disabled={busy} className="btn btn-primary justify-self-start">{busy ? "Sending…" : "Send message"}</Magnetic>
          <p role="status" className="min-h-6 text-sm text-lavender">{status}</p>
        </form>
      </div>
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm text-mist">
        <p>Sania Fida, {new Date().getFullYear()}</p>
        <button className="rounded-full border border-line px-4 py-2 hover:text-fg" onClick={() => goTo("home")}>Back to top</button>
      </footer>
    </section>
  );
}
