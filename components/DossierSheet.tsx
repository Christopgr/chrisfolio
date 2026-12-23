"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectItem } from "@/data/portfolio";
import SystemTrace from "./SystemTrace";
import { ArrowUpRightIcon, CloseIcon } from "./Icons";

interface DossierSheetProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function DossierSheet({ project, onClose }: DossierSheetProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-obsidian/50 backdrop-blur-[3px] flex items-end sm:items-stretch sm:justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="w-full sm:max-w-[600px] max-h-[92vh] sm:max-h-none sm:h-full bg-paper text-ink border-t sm:border-t-0 sm:border-l border-line rounded-t-2xl sm:rounded-none shadow-2xl flex flex-col overflow-hidden overscroll-contain"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-line flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                  <span className="font-mono tabular">{project.period}</span>
                  <span>/</span>
                  <span>{project.domainLabel}</span>
                </div>
                <h3
                  id="dossier-title"
                  className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink mt-1"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close system dossier"
                className="w-9 h-9 rounded-full border border-line-strong bg-paper hover:bg-obsidian hover:text-paper hover:border-obsidian flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-7 overscroll-contain">
              {/* Interactive live trace */}
              <SystemTrace key={project.slug} project={project} />

              {/* Ownership strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-line text-sm">
                <div>
                  <p className="text-xs text-ink-muted mb-1">Ownership</p>
                  <p className="font-medium text-ink">{project.ownership}</p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted mb-1">Stack</p>
                  <p className="font-mono text-xs text-ink leading-relaxed" translate="no">
                    {project.stack.join(", ")}
                  </p>
                </div>
              </div>

              {/* Overview */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-medium text-ink-muted">Overview</h4>
                <p className="text-[15px] text-ink-secondary leading-[1.7]">
                  {project.summary}
                </p>
              </div>

              {/* Contributions */}
              <div className="space-y-3">
                <h4 className="text-xs font-medium text-ink-muted">
                  Engineering scope
                </h4>
                <ul className="space-y-2.5 text-[15px] text-ink">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 leading-relaxed"
                    >
                      <span
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-clay shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-line bg-paper-alt flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-ink-muted truncate" translate="no">
                {project.url}
              </span>
              <a
                href={`https://${project.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-obsidian text-paper text-xs font-medium hover:bg-clay transition-colors shrink-0"
              >
                <span>Visit live site</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
