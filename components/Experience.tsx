import { experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="journey" className="relative py-28 md:py-36">
      <div className="container-pro">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="section-label">Career Journey</div>
              <h2 className="h-display mt-5 text-4xl text-white md:text-5xl">
                A decade of <span className="italic text-accent">compounding</span>{" "}
                domain depth.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={150}>
              <p className="text-white/60">
                From hand-coding TPF assembly for airline reservation platforms
                to owning GenAI-driven discovery in print media — every step
                deepened the bridge between operators and engineers.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative mt-20">
          {/* Spine line */}
          <div className="pointer-events-none absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent md:left-[160px]" />

          <ol className="space-y-12">
            {experience.map((job, i) => (
              <li key={job.company}>
                <Reveal delay={i * 80}>
                  <article className="relative grid grid-cols-1 gap-6 pl-12 md:grid-cols-[160px_1fr] md:gap-10 md:pl-0">
                    {/* Node + period */}
                    <div className="relative">
                      {/* Node */}
                      <span
                        aria-hidden
                        className="absolute -left-12 top-1.5 grid h-10 w-10 place-items-center md:left-[140px]"
                      >
                        <span className="absolute inset-0 rounded-full border border-accent/20 bg-ink-950" />
                        <span className="absolute h-5 w-5 rounded-full border border-accent/40 bg-ink-900" />
                        <span className="relative h-2 w-2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(212,168,87,0.18)]" />
                      </span>

                      <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                        {job.period}
                      </div>
                      <div className="mt-3 hidden text-xs uppercase tracking-[0.2em] text-white/40 md:block">
                        Tenure
                      </div>
                    </div>

                    {/* Content */}
                    <div>
                      <header>
                        <h3 className="font-display text-3xl text-white md:text-[34px]">
                          {job.company}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/55">
                          <span>{job.role}</span>
                          <span className="text-white/20">·</span>
                          <span className="text-accent/90">{job.domain}</span>
                        </div>
                      </header>

                      <div className="card mt-5">
                        <ul className="space-y-3">
                          {job.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex gap-3 text-[15px] leading-relaxed text-white/75"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-2 border-t border-white/5 pt-5">
                          {job.stack.map((t) => (
                            <span key={t} className="chip">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
