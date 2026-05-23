"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { content } from "@/lib/content";

export default function Lede() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const capScale = useTransform(scrollYProgress, [0, 0.3], reduced ? [1, 1] : [0.8, 1]);
  const capRotate = useTransform(scrollYProgress, [0, 0.3], reduced ? [0, 0] : [-6, 0]);

  const l = content.lede;

  return (
    <section id="lede" ref={ref} className="relative border-b border-ink/25 py-24 md:py-32 bg-bg-section/70">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted border-b border-ink/30 pb-3">
          <span>{l.folio}</span>
          <span>· The Lede ·</span>
          <span className="text-accent">{l.byline}</span>
        </div>

        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 font-display text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95] tracking-tight text-center max-w-[18ch] mx-auto"
        >
          <span className="italic">{l.title.split(" ")[0]}</span>{" "}
          {l.title.split(" ").slice(1).join(" ")}
        </motion.h2>

        {/* Drop cap + first paragraph */}
        <div className="mt-16 md:columns-2 md:gap-12">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7 }}
            className="column-body text-[1.1rem] md:text-[1.15rem] text-ink mb-5 first:break-after-column"
          >
            <motion.span
              style={{ scale: capScale, rotate: capRotate }}
              className="font-display text-accent inline-block float-left mr-2 leading-[0.78] origin-bottom-left will-change-transform"
              aria-hidden
            >
              <span className="block text-[6.6em] -mt-1">{l.dropCap}</span>
            </motion.span>
            {l.paragraphs[0].slice(1)}
          </motion.p>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.06, duration: 0.7 }}
            className="column-body text-ink mb-5"
          >
            {l.paragraphs[1]}
          </motion.p>

          {/* Pull quote */}
          <motion.blockquote
            initial={reduced ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="break-inside-avoid my-8 border-y border-ink/30 py-6"
          >
            <p className="font-display italic text-3xl md:text-4xl leading-snug text-accent">
              “{l.pull}”
            </p>
            <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              — Yiyun Yuen, p. {l.folio.replace("PAGE ", "")}
            </footer>
          </motion.blockquote>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.04, duration: 0.7 }}
            className="column-body text-ink mb-5"
          >
            {l.paragraphs[2]}
          </motion.p>

          <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent break-inside-avoid">
            {l.continued}
          </p>
        </div>
      </div>
    </section>
  );
}
