import { profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container-pro">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="section-label">About</div>
              <h2 className="h-display mt-5 text-4xl text-white md:text-5xl">
                Operator at the seam of <em className="text-accent">business</em> and{" "}
                <em className="text-accent">tech</em>.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={120}>
              <p className="font-display text-2xl leading-snug text-white/90 md:text-3xl">
                {profile.summary}
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/65">
                {profile.longSummary}
              </p>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Pillar
                  number="01"
                  title="Discovery"
                  body="Stakeholder interviews, impact analysis, and requirement validation that survives delivery."
                />
                <Pillar
                  number="02"
                  title="Delivery"
                  body="Well-groomed user stories, sharp acceptance criteria, and an Agile cadence teams actually want."
                />
                <Pillar
                  number="03"
                  title="Outcomes"
                  body="Dashboards, KPIs and analytics that close the loop between roadmap and reality."
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillar({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <div className="card group">
      <div className="font-mono text-[11px] tracking-[0.25em] text-accent">
        {number}
      </div>
      <div className="mt-3 font-display text-xl text-white">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-white/60">{body}</div>
    </div>
  );
}
