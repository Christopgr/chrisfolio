"use client";

import { motion } from "framer-motion";
import { SITE_INFO } from "@/data/portfolio";
import ArchitecturalGridCanvas from "./ArchitecturalGridCanvas";
import { ArrowUpRightIcon, CopyIcon } from "./Icons";

interface HeroProps {
  onCopyEmail: () => void;
}

export default function Hero({ onCopyEmail }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line"
    >
      <ArchitecturalGridCanvas />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-10 pt-14 sm:pt-24 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Monumental Awwwards Display Statement */}
          <div className="lg:col-span-8 space-y-7">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[42px] sm:text-[62px] lg:text-[78px] font-light leading-[1.03] tracking-[-0.03em] text-ink"
            >
              Financial APIs and production commerce systems.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base sm:text-lg text-ink-secondary leading-[1.65] max-w-[54ch]"
            >
              Software engineer in Athens working on the TypeScript and MongoDB
              API layer at{" "}
              <a
                href="https://wealthyhood.com"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-underline text-ink font-medium"
              >
                Wealthyhood
              </a>
              . Previously spent nearly five years as a core developer at{" "}
              <span className="text-ink font-medium">SLEED</span> shipping
              e-commerce engines and ERP integrations for Lacoste, Politeia,
              AntetokounBros, and Bodytalk.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-obsidian text-paper text-sm font-medium hover:bg-clay transition-colors"
              >
                <span>Inspect systems</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line-strong bg-paper/90 text-sm font-medium text-ink hover:border-ink transition-colors cursor-pointer"
              >
                <CopyIcon className="w-3.5 h-3.5 text-ink-muted" />
                <span>{SITE_INFO.email}</span>
              </button>
            </motion.div>
          </div>

          {/* Crisp Right Architectural Spec Rail */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-4 border-t border-line-strong pt-5 space-y-3.5 text-sm bg-paper/75 backdrop-blur-[2px]"
          >
            <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-line">
              <span className="text-ink-muted">Currently</span>
              <span className="font-medium text-ink text-right">
                Wealthyhood (API &amp; Web)
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-line">
              <span className="text-ink-muted">Location</span>
              <span className="text-ink text-right">{SITE_INFO.location}</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-line">
              <span className="text-ink-muted">Primary stack</span>
              <span className="font-mono text-xs text-ink text-right" translate="no">
                TS, React, .NET 8, MongoDB
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 pt-0.5 text-xs">
              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary hover:text-clay transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary hover:text-clay transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
