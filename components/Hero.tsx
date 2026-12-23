"use client";

import { useState } from "react";
import { SITE_INFO } from "@/data/portfolio";
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "./Icons";

export default function Hero() {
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
    <section id="top" className="w-full">
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-5 md:gap-x-8 items-start">
          {/* Left margin metadata */}
          <div className="md:col-span-3 md:pt-2 space-y-1 text-sm text-muted">
            <p className="text-text font-medium">Software engineer</p>
            <p>{SITE_INFO.location}</p>
          </div>

          {/* Primary reading rail */}
          <div className="md:col-span-9 space-y-6 max-w-[62ch]">
            <h1 className="font-serif text-[32px] sm:text-[40px] font-normal leading-[1.18] tracking-[-0.02em] text-text">
              Building fintech APIs at Wealthyhood and full-stack commerce
              systems in Athens.
            </h1>

            <p className="text-[15.5px] sm:text-base text-subtle leading-[1.68]">
              I work primarily on the TypeScript and MongoDB API layer at{" "}
              <a
                href="https://wealthyhood.com"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-text"
              >
                Wealthyhood
              </a>
              , alongside internal React tools serving thousands of investors
              daily. Previously spent nearly five years as a core developer at{" "}
              <span className="text-text">SLEED</span> building e-commerce
              platforms, catalog search, and ERP integrations for Lacoste,
              Politeia, AntetokounBros, and Bodytalk.
            </p>

            {/* Quiet inline actions */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1 text-sm">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-text hover:text-accent transition-colors cursor-pointer"
              >
                {copied ? (
                  <CheckIcon className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <CopyIcon className="w-3.5 h-3.5 text-muted" />
                )}
                <span>{copied ? "Copied email" : SITE_INFO.email}</span>
              </button>

              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-subtle hover:text-text transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 text-muted" />
              </a>

              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-subtle hover:text-text transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 text-muted" />
              </a>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied to clipboard." : ""}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
