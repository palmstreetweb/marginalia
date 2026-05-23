"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Bookshelf() {
  const reduced = useReducedMotion();
  const b = content.bookshelf;

  return (
    <section id="bookshelf" className="relative border-b border-ink/25 py-24 md:py-32 bg-bg-section/70">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 mb-16 items-end">
          <div className="md:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent mb-3">
              {b.label}
            </div>
            <motion.h2
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight"
            >
              <span className="italic">{b.heading.split(" ").slice(0, 2).join(" ")}</span>{" "}
              {b.heading.split(" ").slice(2).join(" ")}
            </motion.h2>
          </div>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="md:col-span-5 font-serif italic text-lg leading-snug text-ink-muted"
          >
            {b.body}
          </motion.p>
        </div>

        {/* Bookshelf rail */}
        <div className="relative border-b-2 border-double border-ink pb-6 pt-12">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6 items-end">
            {b.items.map((book, i) => (
              <motion.a
                key={book.title}
                href="#"
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={reduced ? undefined : { y: -8, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                className="group block"
              >
                <div className="relative aspect-[2/3] overflow-hidden bg-ink shadow-[0_12px_28px_-12px_rgba(0,0,0,0.4)]">
                  <Image
                    src={book.cover.src}
                    alt={book.cover.alt}
                    fill
                    sizes="(max-width: 768px) 33vw, 16vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 ring-1 ring-ink/15 pointer-events-none"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/30 to-transparent pointer-events-none"
                  />
                </div>
                <div className="mt-3">
                  <div className="font-display italic text-base leading-tight truncate group-hover:text-accent transition-colors">
                    {book.title}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint mt-1">
                    {book.author} · {book.imprint}, {book.year}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
