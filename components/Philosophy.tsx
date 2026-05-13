import Reveal from "./Reveal";

export default function Philosophy() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-[0.18]" />
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-signal/10 blur-[100px]" />
      </div>

      <div className="container-pro">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="section-label justify-center" />
          </Reveal>

          <Reveal delay={120}>
            <blockquote className="mt-2">
              <p className="h-display text-3xl leading-[1.15] text-white md:text-5xl lg:text-[64px] lg:leading-[1.08]">
                <span className="text-accent">"</span>
                Great products aren't engineered into existence — they're{" "}
                <em className="text-gradient-gold">negotiated</em> into existence,
                between business and technology, every single sprint.
                <span className="text-accent">"</span>
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <Tenet
                num="I."
                title="Outcomes over output"
                body="A delivered story that nobody uses is debt. We measure value, not velocity."
              />
              <Tenet
                num="II."
                title="Bridge, don't translate"
                body="The PO who only translates is replaceable. The PO who bridges shapes the roadmap."
              />
              <Tenet
                num="III."
                title="Trust the data, write the story"
                body="Numbers tell us where we are. Stories tell teams where to take it."
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Tenet({
  num,
  title,
  body,
}: {
  num: string;
  title: string;
  body: string;
}) {
  return (
    <div className="border-l border-accent/30 pl-5">
      <div className="font-display text-2xl italic text-accent">{num}</div>
      <div className="mt-2 font-display text-lg text-white">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-white/55">{body}</div>
    </div>
  );
}
