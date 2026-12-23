"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { PROJECTS, ProjectItem, ProjectSlug } from "@/data/portfolio";
import SystemTrace from "./SystemTrace";
import { ArrowUpRightIcon } from "./Icons";

interface WorkIndexProps {
  onSelectProject: (slug: ProjectSlug) => void;
}

export default function WorkIndex({ onSelectProject }: WorkIndexProps) {
  const [hovered, setHovered] = useState<ProjectItem | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rawX = useMotionValue(420);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 280, damping: 30, mass: 0.45 });
  const smoothY = useSpring(rawY, { stiffness: 280, damping: 30, mass: 0.45 });

  function positionNearRow(rowEl: HTMLElement, clientX?: number, clientY?: number) {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const plateW = 420;
    const plateH = 160;

    const targetX =
      typeof clientX === "number"
        ? Math.max(
            rect.width * 0.38,
            Math.min(clientX - rect.left - plateW * 0.42, rect.width - plateW - 8)
          )
        : Math.max(rect.width * 0.46, rect.width - plateW - 24);

    const targetY =
      typeof clientY === "number"
        ? Math.max(
            -16,
            Math.min(clientY - rect.top - plateH * 0.52, rect.height - plateH + 12)
          )
        : Math.max(
            -16,
            Math.min(rowEl.offsetTop - 12, rect.height - plateH + 12)
          );

    rawX.set(targetX);
    rawY.set(targetY);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const plateW = 420;
    const plateH = 160;

    const clampedX = Math.max(
      rect.width * 0.38,
      Math.min(e.clientX - rect.left - plateW * 0.42, rect.width - plateW - 8)
    );
    const clampedY = Math.max(
      -16,
      Math.min(e.clientY - rect.top - plateH * 0.52, rect.height - plateH + 12)
    );
    rawX.set(clampedX);
    rawY.set(clampedY);
  }

  return (
    <section id="work" className="relative py-20 sm:py-28 border-b border-line">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 sm:pb-10">
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.025em] text-ink">
            Selected systems
          </h2>
          <p className="text-sm text-ink-muted">
            Select any system to trace its architecture and scope.
          </p>
        </div>

        {/* Kinetic Full-Width Editorial Rows + Pointer-Tracking Obsidian Stage */}
        <div
          ref={containerRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHovered(null)}
          onMouseLeave={() => setHovered(null)}
          className="relative border-t border-line-strong"
        >
          {PROJECTS.map((project, idx) => {
            const isHovered = hovered?.slug === project.slug;
            const isDimmed = hovered !== null && !isHovered;

            return (
              <div
                key={project.slug}
                onPointerEnter={(e) => {
                  setHovered(project);
                  positionNearRow(e.currentTarget, e.clientX, e.clientY);
                }}
                onMouseEnter={(e) => {
                  setHovered(project);
                  positionNearRow(e.currentTarget, e.clientX, e.clientY);
                }}
                className="border-b border-line transition-opacity duration-200"
                style={{ opacity: isDimmed ? 0.34 : 1 }}
              >
                <button
                  type="button"
                  onFocus={(e) => {
                    setHovered(project);
                    if (e.currentTarget.parentElement) {
                      positionNearRow(e.currentTarget.parentElement);
                    }
                  }}
                  onBlur={() => setHovered(null)}
                  onClick={() => onSelectProject(project.slug)}
                  className="w-full py-7 sm:py-9 text-left grid grid-cols-1 md:grid-cols-12 gap-y-2 md:gap-x-6 items-baseline group cursor-pointer"
                >
                  {/* Index + Monumental Title */}
                  <div className="md:col-span-6 flex items-baseline gap-4 sm:gap-6 min-w-0">
                    <span className="font-mono text-xs text-ink-muted tabular shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-[30px] sm:text-[42px] lg:text-[48px] font-light tracking-[-0.025em] leading-[1.08] text-ink transition-transform duration-300 ease-out group-hover:translate-x-2.5 group-hover:text-clay">
                      {project.title}
                    </span>
                  </div>

                  {/* Technical Scope */}
                  <div className="md:col-span-4 pl-8 md:pl-0">
                    <p className="text-sm sm:text-[15px] text-ink-secondary">
                      {project.ownership}
                    </p>
                    <p
                      className="font-mono text-xs text-ink-muted mt-1"
                      translate="no"
                    >
                      {project.stack.join(", ")}
                    </p>
                  </div>

                  {/* Period + Action Cue */}
                  <div className="md:col-span-2 pl-8 md:pl-0 flex items-center md:justify-end gap-3 text-xs">
                    <span className="font-mono text-ink-muted tabular">
                      {project.period}
                    </span>
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-line-strong text-ink group-hover:bg-obsidian group-hover:border-obsidian group-hover:text-paper transition-colors">
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}

          {/* Pointer-Tracking Floating Obsidian Architectural Plate (Desktop only) */}
          <motion.div
            aria-hidden="true"
            style={{ x: smoothX, y: smoothY }}
            animate={{
              opacity: hovered ? 1 : 0,
              scale: hovered ? 1 : 0.95,
            }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none hidden lg:block absolute top-0 left-0 z-30 w-[420px] rounded-xl bg-obsidian text-paper border border-obsidian-border shadow-2xl p-4"
          >
            {hovered && (
              <div className="space-y-3">
                <SystemTrace project={hovered} compact />
                <div className="pt-2.5 border-t border-obsidian-border flex items-center justify-between text-[11px] font-mono text-[#9e9b93]">
                  <span>{hovered.url}</span>
                  <span className="text-paper">Click to inspect</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
