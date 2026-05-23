"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { business } from "@/lib/business";
import { content } from "@/lib/content";

export default function Masthead() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const ornamentY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 140]);
  const m = content.masthead;

  return (
    <section id="top" ref={ref} className="relative pt-28 pb-20 border-b border-ink/25 grain">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        {/* Top rule */}
        <div className="border-y-2 border-double border-ink py-3 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted gap-4 flex-wrap">
          <span>{m.volume}</span>
          <span className="hidden md:inline">{m.weatherline}</span>
          <span>{m.date}</span>
        </div>

        {/* Masthead title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 font-display text-[clamp(4rem,16vw,18rem)] leading-[0.85] tracking-[-0.04em] text-center"
        >
          <span className="italic font-normal">M</span>arginalia
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 h-px bg-ink origin-center"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-4 font-display italic text-center text-2xl md:text-3xl text-ink"
        >
          {m.display}{" "}
          <span className="text-accent">{m.display2}</span>
        </motion.p>

        {/* Two column intro */}
        <div className="mt-20 grid md:grid-cols-12 gap-x-10 gap-y-12 items-start">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="md:col-span-7"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
              From the Editors
            </div>
            <p className="column-body text-lg md:text-xl text-ink dropcap">{m.lede}</p>
          </motion.div>

          {/* Feature index */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="md:col-span-5 md:border-l md:border-ink/25 md:pl-10"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
              In this issue
            </div>
            <ol className="divide-y divide-ink/20">
              {m.features.map((f) => (
                <li
                  key={f.title}
                  className="py-4 flex items-baseline gap-4 group cursor-pointer"
                >
                  <span className="font-mono text-[11px] text-ink-faint w-12 shrink-0">
                    {f.folio}
                  </span>
                  <div className="flex-1">
                    <div className="font-display italic text-xl md:text-2xl leading-snug text-ink group-hover:text-accent transition-colors">
                      {f.title}
                    </div>
                    <div className="mt-1 font-sans text-[12px] uppercase tracking-[0.18em] text-ink-muted">
                      {f.author}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>

        {/* Bottom meta */}
        <div className="mt-16 pt-4 border-t-2 border-double border-ink flex flex-wrap items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-ink gap-2">
          <span>{m.weight}</span>
          <span className="text-accent">{m.pricing}</span>
          <span>{business.address.split(",").slice(-2, -1)[0]?.trim()} ↔ World</span>
        </div>
      </div>

      {/* Floating ornament */}
      <motion.div
        aria-hidden
        style={{ y: ornamentY }}
        className="hidden lg:block absolute top-32 right-10 font-display italic text-9xl text-accent/15 select-none will-change-transform"
      >
        ¶
      </motion.div>
    </section>
  );
}
