"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS, ProjectSlug, SITE_INFO } from "@/data/portfolio";

interface HeroProps {
  onSelectProject: (slug: ProjectSlug) => void;
}

export default function Hero({ onSelectProject }: HeroProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE_INFO.email}`;
    }
  }

  return (
    <section id="top" className="relative border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        {/* Eyebrow metadata bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 pb-7 border-b border-border"
        >
          <span className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface border border-border text-xs text-subtle">
            <span className="w-2 h-2 rounded-full bg-accent live-dot" />
            <span>
              Software Engineer at{" "}
              <strong className="font-medium text-text">Wealthyhood</strong>
            </span>
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-muted">
            Fintech · E-Commerce · Full-Stack · Athens
          </span>
        </motion.div>

        {/* Editorial Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="pt-8 sm:pt-10 pb-8 sm:pb-10 text-[42px] sm:text-6xl lg:text-[76px] font-light tracking-[-0.03em] leading-[1.03] text-text max-w-4xl"
        >
          Engineering fintech &amp;{" "}
          <span className="font-display italic font-normal text-accent">
            commerce
          </span>{" "}
          built to scale.
        </motion.h1>

        {/* Asymmetric Split: Positioning + Architectural Index Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.16,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-base sm:text-lg text-subtle leading-relaxed max-w-xl">
              Full-stack software engineer in Athens working on the investment
              platform at{" "}
              <span className="text-text font-medium">Wealthyhood</span>.
              Previously spent nearly five years building flagship e-commerce
              platforms and ERP integrations for brands like{" "}
              <span className="text-text font-medium">
                Lacoste, Politeia, AntetokounBros,
              </span>{" "}
              and <span className="text-text font-medium">Bodytalk</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-dim transition-colors duration-200"
              >
                <span>Explore Selected Work</span>
                <span aria-hidden="true">↓</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface text-text text-sm font-medium border border-border-strong hover:border-text transition-colors duration-200 cursor-pointer"
              >
                <span>
                  {copied ? "Copied email ✓" : `Copy ${SITE_INFO.email}`}
                </span>
              </button>
            </div>
          </motion.div>

          {/* Architectural Profile Index Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 rounded-2xl bg-surface border border-border p-5 space-y-3"
          >
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider pb-2.5 border-b border-border text-brass">
              <span>Index / Profile</span>
              <span>2018 — Present</span>
            </div>
            <div className="grid grid-cols-12 gap-2 text-xs py-1.5 border-b border-border">
              <span className="col-span-4 font-mono text-muted">Focus</span>
              <span className="col-span-8 font-medium text-text">
                API Systems · Full-Stack Web · ERP
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2 text-xs py-1.5 border-b border-border">
              <span className="col-span-4 font-mono text-muted">
                Core Stack
              </span>
              <span className="col-span-8 font-medium text-text">
                TypeScript · React · .NET 8 · MongoDB
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2 text-xs py-1.5 border-b border-border">
              <span className="col-span-4 font-mono text-muted">
                Availability
              </span>
              <span className="col-span-8 text-subtle">
                Low for projects · Open to good chats
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2 text-xs pt-1.5">
              <span className="col-span-4 font-mono text-muted">
                Off-Screen
              </span>
              <span className="col-span-8 text-subtle">
                25-yr family packaging business
              </span>
            </div>
          </motion.div>
        </div>

        {/* Above-the-fold Brand Proof Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="mt-10 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
        >
          <span className="font-mono text-xs uppercase tracking-wider text-muted">
            Shipped production work for
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {PROJECTS.map((project) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => onSelectProject(project.slug)}
                className="text-xs font-semibold tracking-[0.14em] uppercase text-subtle hover:text-accent transition-colors cursor-pointer"
              >
                {project.title === "Lacoste Greece"
                  ? "Lacoste"
                  : project.title === "Politeia Net"
                  ? "Politeia"
                  : project.title}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
