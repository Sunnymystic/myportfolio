import Reveal from "./Reveal";

const placeholders = [
  {
    tag: "Case Study",
    title: "GenAI-driven Legacy Discovery",
    blurb:
      "Reverse-engineering business logic out of unowned legacy code with Copilot + ChatGPT to unlock modernization roadmaps.",
    domain: "Print Media",
  },
  {
    tag: "Case Study",
    title: "Amadeus Integration Playbook",
    blurb:
      "How online travel agencies onboarded faster onto Amadeus APIs through better discovery, scoping and SOAP UI tooling.",
    domain: "Travel · GDS",
  },
  {
    tag: "Case Study",
    title: "Delta zTPF Migration",
    blurb:
      "An award-winning migration of one of the world's largest passenger service systems — without losing a beat in production.",
    domain: "Airlines · PSS",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-28 md:py-36">
      <div className="container-pro">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="section-label">Portfolio</div>
              <h2 className="h-display mt-5 text-4xl text-white md:text-5xl">
                Case studies, <span className="italic text-accent">in motion</span>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={150}>
              <p className="text-white/60">
                A long-form portfolio of selected work is in production. Below
                are placeholders for the studies you'll be able to read here
                soon.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {placeholders.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="card group flex h-full flex-col">
                {/* Decorative panel */}
                <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-xl border border-white/5 bg-gradient-to-br from-ink-800 to-ink-900">
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,87,0.18),transparent_60%)]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="font-display text-[80px] leading-none text-white/5">
                      0{i + 1}
                    </div>
                  </div>
                  <div className="absolute left-4 top-4">
                    <span className="chip">{p.domain}</span>
                  </div>
                  <div className="absolute right-4 top-4">
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                      Coming Soon
                    </span>
                  </div>
                </div>

                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                  {p.tag}
                </div>
                <h3 className="mt-3 font-display text-2xl leading-tight text-white">
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
                  {p.blurb}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-5 text-sm text-white/40">
                  <span>Read case study</span>
                  <span className="transition group-hover:translate-x-1 group-hover:text-accent">
                    →
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Notice */}
        <Reveal delay={300}>
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/5 bg-gradient-to-r from-white/[0.02] to-transparent p-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="grid h-10 w-10 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                <span className="font-mono text-xs">i</span>
              </div>
              <div>
                <div className="text-white">
                  Want to be notified when the case studies are live?
                </div>
                <div className="mt-1 text-sm text-white/55">
                  Drop a note — I'll send a private link once each is ready.
                </div>
              </div>
            </div>
            <a href="#contact" className="btn-ghost">
              Get notified
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
