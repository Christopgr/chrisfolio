"use client";

import { Fragment, useEffect, useState } from "react";
import { ProjectItem } from "@/data/portfolio";
import { PlayIcon } from "./Icons";

interface SystemTraceProps {
  project: ProjectItem;
  compact?: boolean;
}

export default function SystemTrace({
  project,
  compact = false,
}: SystemTraceProps) {
  const [activeIndex, setActiveIndex] = useState<number>(compact ? 1 : 0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timers: number[] = [];

    project.traceSteps.forEach((_, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => {
          setActiveIndex(idx);
        }, idx * 650)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setRunning(false);
      }, project.traceSteps.length * 650 + 350)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [running, project.traceSteps]);

  const currentStep = project.traceSteps[activeIndex] ?? project.traceSteps[0];

  if (compact) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#9e9b93]">
          <span className="truncate" translate="no">
            {project.traceCommand}
          </span>
          <span className="text-clay shrink-0">{project.domainLabel}</span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-1.5">
          {project.traceSteps.map((step, i) => (
            <Fragment key={step.node}>
              <div
                className={`rounded-md px-2.5 py-2 border flex flex-col justify-center ${
                  step.owned
                    ? "bg-[#1b1a18] border-[#3d3934]"
                    : "bg-[#121211] border-[#262421]"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      step.owned ? "bg-clay" : "bg-[#5e5b55]"
                    }`}
                  />
                  <span className="text-[11px] font-medium text-[#f5f3ee] leading-tight">
                    {step.node}
                  </span>
                </div>
                <span className="text-[10px] text-[#9e9b93] mt-0.5 pl-3 leading-tight">
                  {step.sublabel}
                </span>
              </div>
              {i < project.traceSteps.length - 1 && (
                <div className="flex items-center text-[#5e5b55]">
                  <svg
                    className="w-3 h-3"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path d="M2 8H14M10 4.5L13.5 8L10 11.5" />
                  </svg>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-obsidian text-paper p-5 sm:p-6 space-y-5 border border-obsidian-border">
      {/* Header row with interactive trace button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <p className="font-mono text-xs text-[#9e9b93]" translate="no">
            {project.traceCommand}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveIndex(0);
            setRunning(true);
          }}
          disabled={running}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian-surface border border-obsidian-border text-xs font-medium text-paper hover:border-clay hover:text-clay transition-colors disabled:opacity-60 cursor-pointer"
        >
          <PlayIcon className="w-3 h-3 text-clay" />
          <span>{running ? "Tracing…" : "Run trace"}</span>
        </button>
      </div>

      {/* Interactive 3-node topology */}
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2">
        {project.traceSteps.map((step, index) => {
          const isSelected = activeIndex === index;
          return (
            <Fragment key={step.node}>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setActiveIndex(index);
                }}
                aria-pressed={isSelected}
                className={`text-left rounded-lg px-3.5 py-3 border transition-colors flex flex-col justify-center cursor-pointer ${
                  isSelected
                    ? "bg-[#23211e] border-clay"
                    : "bg-obsidian-surface border-obsidian-border hover:border-[#49453f]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                      isSelected
                        ? "bg-clay"
                        : step.owned
                        ? "bg-[#d6886c]"
                        : "bg-[#65625c]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[13px] font-medium text-paper leading-snug">
                    {step.node}
                  </span>
                </div>
                <span className="text-xs text-[#9e9b93] mt-1 pl-3.5 leading-snug">
                  {step.sublabel}
                </span>
              </button>

              {index < project.traceSteps.length - 1 && (
                <div
                  className="flex items-center justify-center text-[#595650] shrink-0"
                  aria-hidden="true"
                >
                  <svg
                    className={`w-3.5 h-3.5 rotate-90 sm:rotate-0 transition-colors ${
                      activeIndex > index ? "text-clay" : ""
                    }`}
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.5 8H13.5" />
                    <path d="M10 4.75L13.5 8L10 11.25" />
                  </svg>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      {/* Live step annotation */}
      <div
        aria-live="polite"
        className="pt-3.5 border-t border-obsidian-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
      >
        <p className="text-[#d4d0c7] leading-relaxed">
          <span className="font-mono text-clay mr-2 tabular">
            [{activeIndex + 1}/{project.traceSteps.length}]
          </span>
          {currentStep.detail}
        </p>
        <span className="inline-flex items-center gap-1.5 text-[#9e9b93] shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-clay" aria-hidden="true" />
          <span>Owned scope</span>
        </span>
      </div>
    </div>
  );
}
