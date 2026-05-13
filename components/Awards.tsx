import { awards } from "@/lib/data";
import Reveal from "./Reveal";

export default function Awards() {
  return (
    <section id="awards" className="relative py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-px divider-gold" />

      <div className="container-pro">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="section-label">Awards & Certifications</div>
              <h2 className="h-display mt-5 text-4xl text-white md:text-5xl">
                Recognition that <span className="italic text-accent">earns</span>{" "}
                trust.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={150}>
              <p className="text-white/60">
                A track record of certifications, training, and awards from the
                world's most demanding travel and engineering enterprises.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-2">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 60}>
              <div className="group flex items-center gap-5 rounded-xl border border-white/5 bg-white/[0.015] p-5 transition hover:border-accent/30 hover:bg-accent/[0.04]">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent/5 text-accent">
                  {a.type === "Certification" ? (
                    <CertIcon />
                  ) : a.type === "Award" ? (
                    <TrophyIcon />
                  ) : (
                    <BookIcon />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-base text-white">{a.title}</div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    {a.type}
                  </div>
                </div>
                <span className="text-white/20 transition group-hover:translate-x-1 group-hover:text-accent">
                  →
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M12 2l2.5 5 5.5 1-4 4 1 5.5L12 15l-5 2.5 1-5.5-4-4 5.5-1L12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M7 4h10v3a5 5 0 01-10 0V4zM5 5H3v2a4 4 0 004 4M19 5h2v2a4 4 0 01-4 4M9 16h6v3H9zM8 21h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M4 4.5A2.5 2.5 0 016.5 2H20v17H6.5A2.5 2.5 0 004 21.5v-17zM4 19.5h16M8 7h8M8 11h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
