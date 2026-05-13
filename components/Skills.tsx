import { skills } from "@/lib/data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="absolute inset-0 -z-10 bg-dotgrid opacity-[0.4]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px divider-gold" />

      <div className="container-pro">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="section-label">Capabilities</div>
              <h2 className="h-display mt-5 text-4xl text-white md:text-5xl">
                A capability stack tuned for{" "}
                <span className="text-gradient-gold italic">delivery</span>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={150}>
              <p className="text-white/60">
                Six pillars I lean on every sprint — from BA fundamentals to data
                tooling to the domain knowledge that makes ARS, PSS, and GDS
                conversations efficient.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 80}>
              <div className="card h-full">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                    0{i + 1}
                  </div>
                  <div className="h-px w-12 bg-gradient-to-r from-accent/60 to-transparent" />
                </div>
                <h3 className="mt-4 font-display text-xl leading-tight text-white">
                  {s.group}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
