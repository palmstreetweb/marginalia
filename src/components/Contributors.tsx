"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Contributors() {
  const reduced = useReducedMotion();
  const c = content.contributors;

  return (
    <section id="contributors" className="relative border-b border-ink/25 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent mb-3">
              {c.label}
            </div>
            <motion.h2
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="font-display text-6xl md:text-[5.5rem] leading-[0.9] tracking-tight"
            >
              <span className="italic">{c.heading.split(" ")[0]}</span>{" "}
              {c.heading.split(" ").slice(1).join(" ")}
            </motion.h2>
          </div>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="md:col-span-6 md:col-start-7 font-serif text-lg md:text-xl leading-relaxed text-ink-muted"
          >
            {c.body}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-4 gap-x-6 gap-y-12">
          {c.people.map((p, i) => (
            <motion.figure
              key={p.name}
              initial={reduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-ink">
                <motion.div
                  whileHover={reduced ? undefined : { scale: 1.05 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover grayscale-[0.4] group-hover:grayscale-0 transition-[filter] duration-700"
                  />
                </motion.div>
                {/* Cinnabar tint on hover */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: "linear-gradient(to top, var(--color-accent), transparent 60%)" }}
                />
              </div>
              <figcaption className="mt-4">
                <div className="font-display italic text-2xl leading-tight">{p.name}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                  {p.works}
                </div>
                <p className="mt-3 font-serif text-base leading-relaxed text-ink-muted">{p.bio}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
