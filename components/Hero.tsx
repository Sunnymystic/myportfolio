"use client";

import { useEffect, useRef } from "react";
import { profile, stats, marqueeTags } from "@/lib/data";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32"
      style={
        {
          "--mx": "50%",
          "--my": "20%",
        } as React.CSSProperties
      }
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-[0.35]" />
      <div className="aurora -z-10 animate-pulse-glow" />
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(800px circle at var(--mx) var(--my), rgba(212,168,87,0.10), transparent 45%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink-950" />

      <div className="container-pro">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="mb-7 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-signal" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/60">
                Available for Product Owner / Product Manager roles
              </span>
            </div>

            <h1 className="h-display text-5xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-[88px]">
              <span className="block text-white/95">{profile.name.split(" ")[0]}</span>
              <span className="block text-gradient-gold italic">
                {profile.name.split(" ")[1]}.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
              <span className="text-white">Product Owner</span> with{" "}
              <span className="text-accent">{profile.yearsExperience}+ years</span>{" "}
              translating ambiguous business problems into shippable software —
              across <span className="text-white">Travel, Airlines, GDS</span>{" "}
              and <span className="text-white">Print Media</span>. Certified
              SAFe® 6 PO/PM. Fluent in legacy mainframes and modern GenAI
              workflows.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href="#journey" className="btn-primary">
                Explore my journey
                <span aria-hidden>→</span>
              </a>
              <a href="#contact" className="btn-ghost">
                Start a conversation
              </a>
              <span className="hidden items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 text-[11px] text-accent/90 sm:inline-flex">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-80" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
                </span>
                <span className="font-mono uppercase tracking-[0.2em]">
                  Ask my Digital Twin →
                </span>
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="hidden items-center gap-2 px-2 text-sm text-white/60 hover:text-white sm:inline-flex"
              >
                <span className="font-mono">{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Right card — credential plate */}
          <div className="lg:col-span-4">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[28px] bg-gradient-to-br from-accent/30 via-transparent to-signal/20 opacity-60 blur-2xl" />
              <div className="glass-strong relative overflow-hidden rounded-2xl p-7">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
                <div className="relative">
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                    /Profile.summary
                  </div>
                  <div className="mt-4 font-display text-2xl leading-tight text-white">
                    Bridging business <span className="italic text-accent">&</span>{" "}
                    technology
                  </div>
                  <div className="mt-4 h-px w-full divider-gold" />
                  <dl className="mt-5 space-y-3 text-sm">
                    <Row k="Role" v={profile.title} />
                    <Row k="Domains" v="Travel · Airlines · GDS · Media" />
                    <Row k="Methodology" v="SAFe 6 · Agile · Lean" />
                    <Row k="Based" v={profile.location} />
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-ink-950 px-6 py-7 transition hover:bg-ink-900"
            >
              <div className="font-display text-4xl text-white md:text-5xl">
                <span className="text-gradient-gold">{s.value}</span>
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="relative mt-20 overflow-hidden border-y border-white/5 bg-white/[0.01] py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink-950 to-transparent" />
        <div className="marquee-track">
          {[...marqueeTags, ...marqueeTags].map((tag, i) => (
            <div
              key={i}
              className="mx-8 flex items-center gap-8 font-display text-2xl text-white/30 hover:text-accent"
            >
              <span>{tag}</span>
              <span className="text-accent/40">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
        {k}
      </dt>
      <dd className="text-right text-white/85">{v}</dd>
    </div>
  );
}
