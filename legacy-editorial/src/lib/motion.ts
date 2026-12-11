"use client";

import { useEffect, useRef } from "react";
import type Lenis from "lenis";

/* One shared rAF loop drives smooth scroll and every scroll-linked effect. */

type FrameFn = (state: FrameState) => void;
export type FrameState = { y: number; vh: number; vw: number; dy: number; time: number };

const subscribers = new Set<FrameFn>();
let lenis: Lenis | null = null;
let rafId = 0;
let lastY = 0;

export const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}
export function getLenis() {
  return lenis;
}

function tick(time: number) {
  lenis?.raf(time);
  const y = window.scrollY;
  const state: FrameState = { y, vh: window.innerHeight, vw: window.innerWidth, dy: y - lastY, time };
  lastY = y;
  subscribers.forEach((fn) => fn(state));
  rafId = requestAnimationFrame(tick);
}

export function startLoop() {
  if (!rafId) rafId = requestAnimationFrame(tick);
}
export function stopLoop() {
  cancelAnimationFrame(rafId);
  rafId = 0;
}

/** Subscribe a callback to the shared frame loop. */
export function useFrame(fn: FrameFn) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    const cb: FrameFn = (s) => ref.current(s);
    subscribers.add(cb);
    return () => {
      subscribers.delete(cb);
    };
  }, []);
}

export function scrollToTarget(target: string | number | HTMLElement) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6 });
    return;
  }
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (typeof el === "number") window.scrollTo({ top: el, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  else el?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Resolves once the intro loader has finished and the page is "ready". */
export function onReady(cb: () => void) {
  if (document.documentElement.classList.contains("ready")) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("site:ready", handler, { once: true });
  return () => window.removeEventListener("site:ready", handler);
}
