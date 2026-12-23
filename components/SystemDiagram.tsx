import { Fragment } from "react";
import { SystemNode } from "@/data/portfolio";

interface SystemDiagramProps {
  nodes: SystemNode[];
  title: string;
}

export default function SystemDiagram({ nodes, title }: SystemDiagramProps) {
  return (
    <figure
      aria-label={`${title} architecture overview`}
      className="rounded-lg bg-bg border border-border p-4 sm:p-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2 sm:gap-2">
        {nodes.map((node, index) => (
          <Fragment key={node.label}>
            <div
              className={`rounded-md px-3.5 py-2.5 border flex flex-col justify-center ${
                node.owned
                  ? "bg-surface/75 border-border-strong"
                  : "bg-bg border-border"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    node.owned ? "bg-accent" : "bg-border-strong"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[13px] font-medium text-text leading-snug">
                  {node.label}
                </span>
              </div>
              <p className="text-xs text-muted mt-1 pl-3.5 leading-snug">
                {node.sublabel}
              </p>
            </div>

            {index < nodes.length - 1 && (
              <div
                className="flex items-center justify-center text-border-strong shrink-0"
                aria-hidden="true"
              >
                <svg
                  className="w-3.5 h-3.5 rotate-90 sm:rotate-0"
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
        ))}
      </div>

      <figcaption className="mt-3 pt-2.5 border-t border-border/80 flex items-center justify-between gap-4 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>Direct contribution / ownership</span>
        </span>
        <span className="font-mono text-xs hidden sm:inline">System path</span>
      </figcaption>
    </figure>
  );
}
