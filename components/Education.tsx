import { education } from "@/lib/data";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="container-pro">
        <Reveal>
          <div className="section-label">Education</div>
          <h2 className="h-display mt-5 text-3xl text-white md:text-4xl">
            Formal foundations.
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 80}>
              <div className="card h-full">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                  {e.year ?? "Degree"}
                </div>
                <div className="mt-4 font-display text-xl leading-tight text-white">
                  {e.degree}
                </div>
                <div className="mt-1 text-sm text-white/55">{e.school}</div>
                <div className="mt-5 flex items-end justify-between border-t border-white/5 pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                    Score
                  </span>
                  <span className="font-display text-2xl text-gradient-gold">
                    {e.score}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
