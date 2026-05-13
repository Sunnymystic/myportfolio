import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-950">
      <div className="container-pro py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-accent/5 text-xs font-bold tracking-widest text-accent">
                SD
              </span>
              <div className="font-display text-lg text-white">
                {profile.name}
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-white/55">
              {profile.title} · {profile.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Sitemap
            </div>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>
                <a href="#about" className="hover:text-accent">
                  About
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-accent">
                  Journey
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-accent">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-accent">
                  Portfolio
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Direct line
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-white/70 hover:text-accent"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="text-white/70 hover:text-accent"
                >
                  {profile.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40 md:flex-row md:items-center">
          <div>
            © {new Date().getFullYear()} {profile.name}. Crafted with intent.
          </div>
          <div className="font-mono">
            <span className="text-accent">●</span> v1.0 — built with Next.js
            & Tailwind
          </div>
        </div>
      </div>
    </footer>
  );
}
