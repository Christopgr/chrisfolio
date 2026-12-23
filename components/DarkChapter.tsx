"use client";

import { useState } from "react";
import { EXPERIENCES, ProjectSlug, STACK_GROUPS } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./Icons";

interface DarkChapterProps {
  onSelectProject: (slug: ProjectSlug) => void;
}

export default function DarkChapter({ onSelectProject }: DarkChapterProps) {
  const [activeStackId, setActiveStackId] = useState<string | null>(null);

  const activeGroup = activeStackId
    ? STACK_GROUPS.find((g) => g.id === activeStackId) ?? null
    : null;

  return (
    <section
      id="experience"
      className="bg-obsidian text-paper py-20 sm:py-28 border-b border-obsidian-border"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 space-y-20 sm:space-y-24">
        {/* Experience Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-start">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[-0.02em] text-paper">
              Experience
            </h2>
            <p className="text-sm text-[#9e9b93] max-w-[30ch] leading-relaxed">
              Seven years across fintech APIs, custom e-commerce engines, and
              connected health software.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-obsidian-border">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="py-7 border-b border-obsidian-border grid grid-cols-1 sm:grid-cols-12 gap-y-3 sm:gap-x-6 items-start"
              >
                <div className="sm:col-span-4 space-y-1">
                  <p className="font-mono text-xs text-[#9e9b93] tabular">
                    {exp.period}
                  </p>
                  <h3 className="text-base font-medium text-paper">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-[#c4c0b8]">{exp.company}</p>
                </div>

                <div className="sm:col-span-8 space-y-3.5">
                  <p className="text-sm sm:text-[15px] text-[#c4c0b8] leading-[1.68]">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                    <p
                      className="font-mono text-xs text-[#8f8c84]"
                      translate="no"
                    >
                      {exp.stack.join(", ")}
                    </p>

                    {exp.linkedProjects && exp.linkedProjects.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {exp.linkedProjects.map((link) => {
                          const highlighted =
                            activeGroup?.relatedProjects.includes(link.slug) ??
                            false;
                          return (
                            <button
                              key={link.slug}
                              type="button"
                              onClick={() => onSelectProject(link.slug)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs transition-colors cursor-pointer ${
                                highlighted
                                  ? "border-clay text-clay bg-obsidian-surface"
                                  : "border-obsidian-border text-[#d6d2ca] hover:border-clay hover:text-clay"
                              }`}
                            >
                              <span>{link.label}</span>
                              <ArrowUpRightIcon className="w-3 h-3" />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Technical Stack Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-start pt-4">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[-0.02em] text-paper">
              Technical stack
            </h2>
            <p className="text-sm text-[#9e9b93] max-w-[30ch] leading-relaxed">
              Hover a discipline to highlight the shipped systems above where it
              runs in production.
            </p>
          </div>

          <div
            className="lg:col-span-8 border-t border-obsidian-border"
            onMouseLeave={() => setActiveStackId(null)}
          >
            {STACK_GROUPS.map((group) => {
              const isActive = activeStackId === group.id;
              return (
                <div
                  key={group.id}
                  onMouseEnter={() => setActiveStackId(group.id)}
                  className={`py-4 px-3 -mx-3 rounded-lg border-b border-obsidian-border grid grid-cols-1 sm:grid-cols-12 gap-y-1.5 sm:gap-x-6 items-baseline transition-colors ${
                    isActive ? "bg-obsidian-surface" : ""
                  }`}
                >
                  <span
                    className={`sm:col-span-4 text-sm font-medium transition-colors ${
                      isActive ? "text-clay" : "text-[#9e9b93]"
                    }`}
                  >
                    {group.label}
                  </span>
                  <span
                    className="sm:col-span-8 font-mono text-xs sm:text-[13px] text-paper leading-relaxed"
                    translate="no"
                  >
                    {group.items.join("  /  ")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
