"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectItem } from "@/data/portfolio";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function CaseStudyDrawer({
  project,
  onClose,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-text/45 backdrop-blur-[2px] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg h-full bg-surface text-text border-l border-border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-border flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {project.eyebrow}
                </p>
                <h3
                  id="case-study-title"
                  className="text-lg font-medium text-text mt-0.5"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-9 h-9 rounded-full border border-border bg-bg text-subtle hover:text-text hover:border-border-strong flex items-center justify-center text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div
                className="rounded-xl p-5 text-white space-y-2"
                style={{ background: project.accentBg }}
              >
                <p className="font-mono text-xs uppercase tracking-wider text-white/80">
                  {project.brand}
                </p>
                <p className="font-display text-2xl sm:text-[26px] leading-snug">
                  {project.headline}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-bg border border-border">
                  <div className="font-mono uppercase text-muted mb-1">
                    Role / Context
                  </div>
                  <div className="font-medium text-text">{project.role}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-bg border border-border">
                  <div className="font-mono uppercase text-muted mb-1">
                    Ownership
                  </div>
                  <div className="font-medium text-text">
                    {project.ownership}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                  Overview
                </h4>
                <p className="text-sm text-subtle leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                  Key Contributions
                </h4>
                <ul className="space-y-2.5 text-sm text-text">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                  Stack &amp; Domain
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-bg border border-border text-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-6 py-4 border-t border-border bg-bg flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-muted truncate">
                {project.url}
              </span>
              <a
                href={`https://${project.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-xs font-medium hover:bg-accent-dim transition-colors shrink-0"
              >
                <span>Visit Live Site</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
