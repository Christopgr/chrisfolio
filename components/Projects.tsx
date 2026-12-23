"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, ProjectSlug } from "@/data/portfolio";
import SystemDiagram from "./SystemDiagram";
import { ArrowUpRightIcon, ChevronIcon } from "./Icons";

export default function Projects() {
  const [openSlug, setOpenSlug] = useState<ProjectSlug | null>("wealthyhood");

  function toggleProject(slug: ProjectSlug) {
    setOpenSlug((current) => (current === slug ? null : slug));
  }

  return (
    <section id="work" className="w-full">
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 items-start">
          {/* Left rail section heading */}
          <div className="md:col-span-3 md:pt-1">
            <h2 className="text-sm font-medium text-text">Selected work</h2>
            <p className="text-xs text-muted mt-1 leading-relaxed">
              Select an entry to inspect system architecture and scope.
            </p>
          </div>

          {/* Right rail expandable engineering ledger */}
          <div className="md:col-span-9 border-t border-border">
            {PROJECTS.map((project) => {
              const isOpen = openSlug === project.slug;
              const panelId = `project-panel-${project.slug}`;

              return (
                <div key={project.slug} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => toggleProject(project.slug)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full py-4 text-left flex items-start sm:items-baseline justify-between gap-4 group cursor-pointer"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="text-[15.5px] font-medium text-text group-hover:text-accent transition-colors">
                          {project.title}
                        </span>
                        <span className="text-sm text-subtle">
                          {project.scopeLine}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 pt-0.5 sm:pt-0">
                      <span className="font-mono text-xs text-muted tabular">
                        {project.period}
                      </span>
                      <ChevronIcon
                        className={`w-3.5 h-3.5 text-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-text" : ""
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.22,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pt-1 space-y-5">
                          {/* Hairline system architecture diagram */}
                          <SystemDiagram
                            nodes={project.topology}
                            title={project.title}
                          />

                          {/* Concise technical notes */}
                          <div className="space-y-3 max-w-[60ch]">
                            <p className="text-sm text-subtle leading-[1.68]">
                              {project.summary}
                            </p>

                            <ul className="space-y-1.5 text-sm text-text">
                              {project.notes.map((note) => (
                                <li
                                  key={note}
                                  className="flex items-start gap-2.5 leading-relaxed"
                                >
                                  <span
                                    className="mt-2.5 w-1 h-1 rounded-full bg-muted shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{note}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Quiet metadata footer + external link */}
                          <div className="pt-3 border-t border-border/80 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-xs">
                            <div className="space-y-1 text-muted min-w-0">
                              <p>
                                <strong className="font-medium text-subtle">
                                  Scope:
                                </strong>{" "}
                                {project.ownership}
                              </p>
                              <p className="font-mono" translate="no">
                                {project.stack.join(", ")}
                              </p>
                            </div>

                            <a
                              href={`https://${project.url}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-text hover:text-accent transition-colors shrink-0 self-start sm:self-end"
                              translate="no"
                            >
                              <span>{project.url}</span>
                              <ArrowUpRightIcon className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
