"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Counts up to a value like "3000+" once visible. Server-renders the final value. */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const m = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!inView || reduce || !m || !ref.current) return;
    const el = ref.current;
    const target = Number(m[1]);
    const ctl = animate(0, target, {
      duration: target > 100 ? 2 : 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v).toLocaleString("en-IN")}${m[2]}`),
    });
    return () => ctl.stop();
  }, [inView, reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref} className={className}>{value}</span>;
}
