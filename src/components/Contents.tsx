"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Contents() {
  const reduced = useReducedMotion();
  const c = content.contents;

  return (
    <section id="contents" className="relative border-b border-ink/25 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 mb-16 items-end">
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent mb-3">
              {c.label}
            </div>
            <motion.h2
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="font-display text-7xl md:text-[8rem] leading-[0.85] tracking-tight"
            >
              <span className="italic">C</span>ontents
            </motion.h2>
          </div>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="md:col-span-7 md:col-start-6 font-serif italic text-xl md:text-2xl leading-snug text-ink"
          >
            {c.intro}
          </motion.p>
        </div>

        <ol className="border-t-2 border-double border-ink">
          {c.items.map((item, i) => (
            <motion.li
              key={item.folio}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: Math.min(i * 0.04, 0.4), duration: 0.6 }}
              className="border-b border-ink/20 py-5 grid grid-cols-12 gap-3 md:gap-6 group items-baseline cursor-pointer hover:bg-accent/[0.04] transition-colors px-2 md:px-4 -mx-2 md:-mx-4"
            >
              <span className="col-span-2 md:col-span-1 font-mono text-[12px] text-ink-muted">
                {item.folio}
              </span>
              <span className="col-span-10 md:col-span-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                {item.section}
              </span>
              <div className="col-span-12 md:col-span-7 md:order-3">
                <h3 className="font-display italic text-2xl md:text-3xl leading-snug text-ink group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 font-serif text-base text-ink-muted leading-snug max-w-[60ch]">
                  {item.blurb}
                </p>
              </div>
              <div className="col-span-12 md:col-span-2 md:order-4 font-sans text-sm text-ink-muted">
                <div>{item.author}</div>
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-faint mt-1">
                  · {item.type.toLowerCase()} ·
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
