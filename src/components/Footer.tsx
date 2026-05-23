import { business } from "@/lib/business";
import { content } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative bg-bg pt-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="border-t-2 border-double border-ink py-10 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="font-display text-4xl leading-none">
              <span className="italic text-accent">M</span>arginalia
            </div>
            <p className="mt-3 font-serif italic text-lg text-ink leading-snug max-w-[36ch]">
              {business.tagline}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              {business.address}
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted mb-3">
              Sections
            </div>
            <ul className="space-y-2 font-serif text-base">
              {content.nav.links.map((l) => (
                <li key={l.href}>
                  <a className="hover:text-accent" href={l.href}>
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted mb-3">
              Elsewhere
            </div>
            <ul className="space-y-2 font-serif text-base">
              {business.socials.map((s) => (
                <li key={s.href}>
                  <a className="hover:text-accent" href={s.href}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted mb-3">
              Office
            </div>
            <a className="font-serif italic text-lg text-ink hover:text-accent" href={`mailto:${business.email}`}>
              {business.email}
            </a>
            <p className="mt-2 font-mono text-sm text-ink-muted tracking-wide">
              {business.phone}
            </p>
          </div>
        </div>
        <div className="border-t border-ink/30 py-6 flex flex-wrap items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
          <span className="normal-case tracking-normal font-serif italic">
            {content.footer.copyright}
          </span>
          <div className="flex items-center gap-6">
            {content.footer.links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-accent">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
