"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { business } from "@/lib/business";
import { content } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = previous;
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bg/95 border-b border-ink/15 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 flex items-baseline justify-between pt-1">
        <a href="#top" className="font-display font-bold text-2xl tracking-tight leading-none">
          <span className="italic mr-1 text-accent">M</span>arginalia
          <span className="ml-2 align-baseline text-[10px] font-mono tracking-[0.22em] uppercase text-ink-faint">
            EST. MMXII
          </span>
        </a>

        <nav className="hidden md:flex items-baseline gap-7 font-sans text-[13px]">
          {content.nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink hover:text-accent transition-colors smallcap"
            >
              {l.name}
            </a>
          ))}
          <a
            href={content.nav.cta.href}
            className="inline-flex items-center gap-1 bg-ink text-bg font-sans text-[12px] uppercase tracking-[0.16em] px-5 h-10 min-h-[44px] hover:bg-accent transition-colors"
          >
            {content.nav.cta.name} →
          </a>
        </nav>

        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="md:hidden font-mono text-[11px] uppercase tracking-[0.2em] border border-ink px-4 h-11 min-h-[44px]"
        >
          Index +
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-bg flex flex-col"
          >
            <div className="px-6 h-16 flex items-baseline justify-between pt-3 border-b border-ink/20">
              <span className="font-display italic text-xl">{business.name}</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="font-mono text-[11px] uppercase tracking-[0.2em] border border-ink px-4 py-3 min-h-[48px]"
              >
                Close ×
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-6 gap-1">
              {content.nav.links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.45 }}
                  className="font-display italic text-5xl leading-tight tracking-tight"
                >
                  <span className="text-accent font-mono not-italic text-sm align-top mr-3">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  {l.name}
                </motion.a>
              ))}
              <motion.a
                href={content.nav.cta.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8 inline-flex items-center gap-2 bg-accent text-on-accent font-sans text-sm uppercase tracking-[0.16em] px-6 h-12 self-start min-h-[48px]"
              >
                {content.nav.cta.name} →
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
