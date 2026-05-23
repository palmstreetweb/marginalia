"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Subscribe() {
  const reduced = useReducedMotion();
  const s = content.subscribe;

  return (
    <section id="subscribe" className="relative border-b border-ink/25 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent mb-3">
            {s.label}
          </div>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl md:text-[5rem] leading-[0.95] tracking-tight"
          >
            <span className="italic">Four issues.</span>{" "}
            Two hundred and eighty days.
          </motion.h2>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="mt-6 font-serif text-lg leading-relaxed text-ink-muted max-w-[44ch]"
          >
            {s.body}
          </motion.p>
        </div>

        <div className="md:col-span-7 grid md:grid-cols-2 gap-6">
          {s.tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={reduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduced ? undefined : { y: -4 }}
              className={`p-8 border-2 ${
                i === 0 ? "border-ink bg-bg" : "border-accent bg-accent text-on-accent"
              }`}
            >
              <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.22em] mb-6">
                <span>0{i + 1} / Tier</span>
                <span className={i === 0 ? "text-accent" : "text-on-accent/70"}>
                  {t.cadence}
                </span>
              </div>
              <div className="font-display text-7xl leading-none">
                <span className="italic">{t.price}</span>
              </div>
              <div className="mt-3 font-display italic text-3xl">{t.name}</div>
              <ul className="mt-8 space-y-3 font-serif text-base">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-baseline gap-3">
                    <span aria-hidden className="text-accent">
                      {i === 0 ? "✦" : <span className="text-on-accent">✦</span>}
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <a
                href={s.ctaHref}
                className={`mt-10 inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.16em] px-6 h-12 min-h-[48px] ${
                  i === 0
                    ? "bg-ink text-bg hover:bg-accent"
                    : "bg-on-accent text-accent hover:bg-bg"
                } transition-colors`}
              >
                {s.ctaText}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
