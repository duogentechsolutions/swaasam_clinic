"use client";

import { useEffect, useRef, useState } from "react";
import { getLenis, useFrame } from "@/lib/motion";
import { site } from "@/content/site";

const links = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "facilities", label: "Facilities" },
  { id: "visit", label: "Visit" },
];

export default function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Active section
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const hero = document.getElementById("top");
    if (hero) io.observe(hero);
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Close menu on navigation / Escape; lock scroll while open
  useEffect(() => {
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("site:navigate", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("site:navigate", close);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle("locked", open);
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  // Hide on scroll down, show on scroll up; page progress hairline
  useFrame(({ y, vh, dy }) => {
    const nav = navRef.current;
    if (!nav) return;
    if (!open) {
      if (y > vh && dy > 2) nav.classList.add("hide");
      else if (dy < -2 || y < vh) nav.classList.remove("hide");
    }
    const max = document.documentElement.scrollHeight - vh;
    progressRef.current?.style.setProperty("--p", String(max > 0 ? y / max : 0));
  });

  const current = links.find((l) => l.id === active);
  const metaLabel = current ? current.label : site.tagline;

  return (
    <>
      <header className="nav" ref={navRef}>
        <a href="#top" className="wordmark" aria-label={`${site.clinic}, back to top`}>
          {site.short}<em>.</em>
        </a>
        <p className="nav-meta" aria-live="polite">
          <span>Chest Clinic</span>
          <span className="nav-sep">/</span>
          <span className="nav-swap">
            <span key={metaLabel} className="nav-swap-in">{metaLabel}</span>
          </span>
        </p>
        <nav className="nav-links" aria-label="Primary">
          {links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? "active" : ""} aria-current={active === l.id ? "true" : undefined}>
              <sup>0{i + 1}</sup>
              {l.label}
            </a>
          ))}
        </nav>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="menu-btn-label" data-open={open}>
            <span>Menu</span>
            <span>Close</span>
          </span>
        </button>
        <span className="nav-progress" ref={progressRef} aria-hidden="true" />
      </header>

      <div className={`menu ${open ? "open" : ""}`} id="menu" aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} style={{ ["--i" as string]: i }}>
              <sup>0{i + 1}</sup>
              <span>{l.label}</span>
            </a>
          ))}
        </nav>
        <p className="menu-foot">
          {site.doctor.name} · {site.doctor.qualifications} · Reg. No. {site.doctor.registration}
        </p>
      </div>
    </>
  );
}
