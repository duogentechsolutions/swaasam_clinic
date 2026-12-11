"use client";

import { useRef, useState } from "react";
import { useFrame } from "@/lib/motion";
import { site, type Facility } from "@/content/site";
import Words from "./Words";

const GROUPS: Facility["group"][] = ["Diagnostics", "Treatment", "Recovery"];

export default function Facilities() {
  const [group, setGroup] = useState<Facility["group"] | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  // Cursor-following chip (eased)
  useFrame(() => {
    const chip = chipRef.current;
    if (!chip) return;
    pos.current.x += (target.current.x - pos.current.x) * 0.16;
    pos.current.y += (target.current.y - pos.current.y) * 0.16;
    chip.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
  });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = listRef.current!.getBoundingClientRect();
    target.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const active = hover !== null ? site.facilities[hover] : null;

  return (
    <section className="facilities" id="facilities" data-theme="light">
      <div className="wrap">
        <div className="fac-head">
          <p className="label">( Facilities )</p>
          <Words as="h2" className="h2" text="Ten services, *one* roof." />
          <div className="fac-side">
            <p className="fac-sub">Diagnostics, procedures and recovery in one place, so care is faster and simpler.</p>
            <div className="legend" role="group" aria-label="Highlight services by type">
              {GROUPS.map((g) => {
                const count = site.facilities.filter((f) => f.group === g).length;
                return (
                  <button
                    key={g}
                    type="button"
                    className={group === g ? "on" : ""}
                    aria-pressed={group === g}
                    onClick={() => setGroup((cur) => (cur === g ? null : g))}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setGroup(g)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setGroup(null)}
                  >
                    {g} <sup>{String(count).padStart(2, "0")}</sup>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="index-wrap" ref={listRef} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        <ul className={`index ${group ? "filtering" : ""}`}>
          {site.facilities.map((f, i) => (
            <li
              key={f.name}
              data-reveal
              data-match={group === f.group ? "" : undefined}
              style={{ ["--d" as string]: `${(i % 10) * 0.05}s` }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
            >
              <span className="i-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="i-name">{f.name}</span>
              <span className="i-desc">{f.desc}</span>
            </li>
          ))}
        </ul>
          <div className={`chip ${active ? "show" : ""}`} ref={chipRef} aria-hidden="true">
            <span className="chip-inner">
              <em>{active ? String((hover ?? 0) + 1).padStart(2, "0") : ""}</em>
              <small>{active?.group}</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
