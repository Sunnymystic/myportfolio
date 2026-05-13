"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Capabilities" },
  { href: "#awards", label: "Awards" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-2xl bg-ink-950/70 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-pro flex h-16 items-center justify-between md:h-20">
        <a
          href="#top"
          className="group flex items-center gap-3 font-display text-lg"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-accent/20 to-accent/0 text-accent">
            <span className="text-xs font-bold tracking-widest">SD</span>
            <span className="absolute -inset-px rounded-lg bg-gradient-to-r from-accent/40 to-transparent opacity-0 blur transition group-hover:opacity-100" />
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-white/90 sm:inline">
            Sunny Dogra
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative rounded-full px-4 py-2 text-sm text-white/70 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="#contact" className="btn-primary text-sm">
            Get in touch
            <span aria-hidden>→</span>
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 md:hidden"
        >
          <span className="flex flex-col gap-1.5">
            <span
              className={`h-px w-5 bg-white transition ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span className={`h-px w-5 bg-white ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-px w-5 bg-white transition ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden border-b border-white/5 bg-ink-950/95 backdrop-blur-xl transition-all duration-500 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="container-pro flex flex-col gap-1 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm text-white/80 hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary mt-2 justify-center">
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
