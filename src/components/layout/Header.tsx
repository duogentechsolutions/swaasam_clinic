"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { nav } from "@/content/site";
import { contact, telHref } from "@/lib/contact";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open ? "border-line bg-white/90 shadow-[0_8px_30px_-20px_rgb(16_42_67/0.35)] backdrop-blur-xl" : "border-transparent bg-white"
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active(n.href) ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                    active(n.href) ? "text-teal" : "text-ink/80 hover:text-navy"
                  }`}
                >
                  {n.label}
                  {active(n.href) && (
                    <motion.span layoutId="nav-dot" className="absolute inset-x-3.5 -bottom-[0.2rem] h-0.5 rounded-full bg-teal" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/book"
            className="hidden h-11 items-center gap-2 rounded-full bg-teal px-5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-teal-700 sm:inline-flex"
          >
            <CalendarCheck className="size-4" aria-hidden="true" /> Book Appointment
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-full border border-line text-navy lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col py-6">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                  <Link
                    href={n.href}
                    aria-current={active(n.href) ? "page" : undefined}
                    className={`flex items-center justify-between border-b border-line py-4 font-display text-2xl font-bold ${active(n.href) ? "text-teal" : "text-navy"}`}
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 grid gap-3">
                <Link href="/book" className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-teal font-semibold text-white">
                  <CalendarCheck className="size-4" aria-hidden="true" /> Book Appointment
                </Link>
                {contact.phoneDisplay && (
                  <a href={telHref} className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line font-semibold text-navy">
                    <Phone className="size-4" aria-hidden="true" /> Call {contact.phoneDisplay.value}
                  </a>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
