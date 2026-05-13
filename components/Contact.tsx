import { profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px divider-gold" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,87,0.10),transparent_60%)]" />
      </div>

      <div className="container-pro">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="section-label">Contact</div>
              <h2 className="h-display mt-5 text-4xl leading-[1.05] text-white md:text-6xl">
                Let's build the next{" "}
                <span className="text-gradient-gold italic">unfair</span>{" "}
                advantage.
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 max-w-xl text-lg text-white/65">
                If you're hiring a Product Owner who can speak fluent business
                AND walk the engineering floor, let's talk.
              </p>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  Email me
                  <span aria-hidden>→</span>
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="btn-ghost"
                >
                  Call directly
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={200}>
              <div className="glass-strong rounded-2xl p-7">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                  /Direct.line
                </div>
                <ul className="mt-5 divide-y divide-white/5">
                  <ContactRow
                    label="Email"
                    value={profile.email}
                    href={`mailto:${profile.email}`}
                  />
                  <ContactRow
                    label="Phone"
                    value={profile.phone}
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  />
                  <ContactRow label="Based" value={profile.location} />
                  <ContactRow label="Open to" value="PO / PM / Sr BA roles" />
                </ul>
                <div className="mt-6 flex items-center gap-2 text-xs text-white/45">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                  </span>
                  Currently available · responds within 24h
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="group flex items-center justify-between py-4 transition">
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
        {label}
      </div>
      <div
        className={`text-right text-white/85 ${
          href ? "group-hover:text-accent" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
  return (
    <li>
      {href ? (
        <a href={href} className="block">
          {inner}
        </a>
      ) : (
        inner
      )}
    </li>
  );
}
