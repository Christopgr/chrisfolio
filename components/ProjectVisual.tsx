"use client";

import { ProjectSlug } from "@/data/portfolio";

interface ProjectVisualProps {
  slug: ProjectSlug;
  url: string;
  via: string | null;
}

export default function ProjectVisual({ slug, url, via }: ProjectVisualProps) {
  if (slug === "wealthyhood") {
    return (
      <div
        className="h-full p-6 sm:p-8 flex items-center justify-center relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #182036 0%, #24335c 55%, #151b2e 100%)",
        }}
      >
        <div className="stage-zoom w-full max-w-lg rounded-xl bg-[#fdfdfe] text-[#111827] shadow-2xl border border-white/20 overflow-hidden">
          {/* Mock browser bar */}
          <div className="px-4 py-2.5 bg-[#f4f5fa] border-b border-[#e5e7eb] flex items-center justify-between text-xs text-[#64748b]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#cbd5e1]" />
              <span className="w-2 h-2 rounded-full bg-[#cbd5e1]" />
              <span className="w-2 h-2 rounded-full bg-[#cbd5e1]" />
            </div>
            <span className="font-mono text-xs truncate">api.wealthyhood.com</span>
            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono text-xs shrink-0">
              LIVE
            </span>
          </div>

          {/* Harmonized Fintech UI + API Vignette */}
          <div className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-7 space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-[#4338ca]">
                Investment Platform
              </div>
              <div className="text-lg sm:text-xl font-semibold tracking-tight leading-snug text-[#0f172a]">
                Wealth-building made accessible.
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="p-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                  <div className="text-xs text-[#64748b]">Primary Focus</div>
                  <div className="text-xs font-semibold text-[#0f172a] mt-0.5">
                    API Layer
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                  <div className="text-xs text-[#64748b]">Daily Reach</div>
                  <div className="text-xs font-semibold text-[#0f172a] mt-0.5">
                    Thousands
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Growth Curve Card */}
            <div className="sm:col-span-5 rounded-xl bg-[#0f172a] text-white p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-100">Portfolio</span>
                <span className="font-mono text-emerald-400">ACTIVE</span>
              </div>
              <svg
                viewBox="0 0 140 58"
                className="w-full h-14 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="whArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,48 C22,44 30,36 48,38 C66,40 76,22 94,20 C112,18 122,10 140,6 L140,58 L0,58 Z"
                  fill="url(#whArea)"
                />
                <path
                  d="M0,48 C22,44 30,36 48,38 C66,40 76,22 94,20 C112,18 122,10 140,6"
                  fill="none"
                  stroke="#818cf8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="140" cy="6" r="3.5" fill="#a5b4fc" />
              </svg>
              <div className="font-mono text-xs text-slate-300 border-t border-slate-700/80 pt-2">
                TS · React · MongoDB
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "lacoste") {
    return (
      <div
        className="p-5 sm:p-6 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #0b3d2b 0%, #11583e 100%)",
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="font-mono text-xs text-emerald-100/85 truncate">
            {url}
          </span>
          {via && (
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/15 text-white font-medium shrink-0">
              via {via}
            </span>
          )}
        </div>
        <div className="stage-zoom rounded-xl bg-[#fafaf8] text-[#141414] p-4 shadow-xl border border-white/15">
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-neutral-200 text-xs">
            <span className="font-semibold tracking-[0.2em] uppercase text-[#0b3d2b]">
              LACOSTE
            </span>
            <span className="font-mono text-neutral-500">CATALOG · ERP</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="col-span-2 rounded-lg bg-[#e9edea] p-3 flex flex-col justify-between min-h-[92px]">
              <span className="text-xs font-semibold text-[#0b3d2b]">
                Greek Market Storefront
              </span>
              <span className="text-xs text-neutral-600 leading-snug">
                Multi-category navigation &amp; checkout flows
              </span>
            </div>
            <div className="rounded-lg bg-[#0b3d2b] text-white p-3 flex flex-col justify-between min-h-[92px]">
              <span className="font-mono text-xs text-emerald-200">ERP</span>
              <span className="text-xs leading-snug">Owned sync layer</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "politeianet") {
    return (
      <div
        className="p-5 sm:p-6 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #6e471b 0%, #966527 100%)",
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="font-mono text-xs text-amber-100/85 truncate">
            {url}
          </span>
          {via && (
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/15 text-white font-medium shrink-0">
              via {via}
            </span>
          )}
        </div>
        <div className="stage-zoom rounded-xl bg-[#fdfbf6] text-[#1a1612] p-4 shadow-xl border border-white/15">
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-amber-900/15 text-xs">
            <span className="font-display text-base font-medium text-[#1d4e89]">
              Πολιτεία
            </span>
            <span className="font-mono text-neutral-500">45 YRS HERITAGE</span>
          </div>
          <div className="min-h-[92px] flex flex-col justify-between gap-2.5">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200/70 text-xs text-neutral-700">
              <span aria-hidden="true">⌕</span>
              <span className="truncate">
                Search hundreds of thousands of titles…
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-700">
              <span className="px-2 py-0.5 rounded bg-neutral-100">
                Reading Lists
              </span>
              <span className="px-2 py-0.5 rounded bg-neutral-100">
                Editorial
              </span>
              <span className="px-2 py-0.5 rounded bg-neutral-100">
                Reviews
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "antetokounbros") {
    return (
      <div
        className="p-5 sm:p-6 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #141417 0%, #282830 100%)",
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="font-mono text-xs text-neutral-300 truncate">
            {url}
          </span>
          {via && (
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/15 text-white font-medium shrink-0">
              via {via}
            </span>
          )}
        </div>
        <div className="stage-zoom rounded-xl bg-[#111113] text-white p-4 shadow-xl border border-white/15">
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10 text-xs">
            <span className="font-semibold tracking-[0.16em] uppercase">
              ANTETOKOUNBROS
            </span>
            <span className="font-mono text-neutral-400">MULTI-CURRENCY</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="col-span-2 rounded-lg bg-gradient-to-br from-neutral-800 to-neutral-900 border border-white/10 p-3 flex flex-col justify-between min-h-[92px]">
              <span className="font-mono text-xs text-neutral-400">
                GLOBAL DROPS
              </span>
              <span className="text-xs font-medium text-neutral-100 leading-snug">
                Global shipping &amp; premium collections
              </span>
            </div>
            <div className="rounded-lg bg-white text-black p-3 flex flex-col justify-between min-h-[92px]">
              <span className="font-mono text-xs text-neutral-500">OWNED</span>
              <span className="text-xs font-semibold leading-snug">
                FE · BE · ERP
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Bodytalk
  return (
    <div
      className="p-5 sm:p-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(145deg, #2c1419 0%, #6a1e2b 100%)",
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <span className="font-mono text-xs text-rose-100/85 truncate">
          {url}
        </span>
        {via && (
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/15 text-white font-medium shrink-0">
            via {via}
          </span>
        )}
      </div>
      <div className="stage-zoom rounded-xl bg-white text-[#141414] p-4 shadow-xl border border-white/15">
        <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-neutral-200 text-xs">
          <span className="font-bold tracking-tight">BODYTALK.</span>
          <span className="font-mono text-neutral-500">BIZWEB · .NET 8</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-lg bg-neutral-100 p-3 flex flex-col justify-between min-h-[92px]">
            <span className="text-xs font-semibold text-[#991b1b]">
              Dynamic Filtering
            </span>
            <span className="text-xs text-neutral-600 leading-snug">
              Klarna · Klaviyo · GTM · Skroutz
            </span>
          </div>
          <div className="rounded-lg bg-[#18181b] text-white p-3 flex flex-col justify-between min-h-[92px]">
            <span className="font-mono text-xs text-rose-300">STACK</span>
            <span className="text-xs leading-snug">FE · BE · ERP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
