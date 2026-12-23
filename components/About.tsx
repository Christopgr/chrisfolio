"use client";

import AnimatedSection from "./AnimatedSection";
import { CAPABILITIES } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-border relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimatedSection>
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
              02 / Background &amp; Craft
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-text">
              Built on code &amp;{" "}
              <span className="font-display italic text-accent">
                real-world commerce
              </span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Narrative + Dedicated Family Business Feature */}
          <AnimatedSection delay={0.08} className="lg:col-span-6 space-y-6">
            <p className="font-display text-2xl sm:text-[28px] leading-snug text-text">
              I care about software that moves real money, ships real goods, and
              holds up when business gets messy.
            </p>

            <div className="space-y-4 text-sm sm:text-[15px] text-subtle leading-relaxed">
              <p>
                Software engineer based in Athens, Greece. Currently working at{" "}
                <span className="text-text font-medium">Wealthyhood</span>, an
                investment platform that makes wealth-building accessible to
                everyone.
              </p>
              <p>
                Before fintech, I spent nearly five years building e-commerce
                platforms as one of the core developers at{" "}
                <span className="text-text font-medium">SLEED</span> for brands
                like Lacoste, Politeia, and AntetokounBros — product catalogs,
                checkout flows, search engines, analytics, payment, and ERP
                integrations.
              </p>
            </div>

            {/* Beyond the Terminal — Family Packaging Business */}
            <div className="rounded-2xl bg-surface border border-border p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brass-soft text-brass">
                  Beyond the Terminal · 25+ Years
                </span>
                <span className="font-mono text-xs text-muted">
                  Family Business
                </span>
              </div>
              <h3 className="font-display text-2xl text-text">
                Co-owner of a family packaging business
              </h3>
              <p className="text-sm text-subtle leading-relaxed">
                My family has been in the packaging sector for over 25 years and
                most of my working life has been spent there — sales, designing,
                deliveries, partner relations, and transitioning through the
                financial crisis. Nowadays I mostly help with admin, imports,
                and the occasional delivery.
              </p>
            </div>
          </AnimatedSection>

          {/* Right: Architectural Capabilities Matrix */}
          <AnimatedSection delay={0.16} className="lg:col-span-6">
            <div className="rounded-2xl bg-surface border border-border overflow-hidden">
              <div className="px-6 py-4 bg-bg-alt border-b border-border flex items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-text">
                  Technical Capabilities
                </span>
                <span className="font-mono text-xs text-muted">
                  Full-Stack · Commerce · APIs
                </span>
              </div>

              <div className="divide-y divide-border">
                {CAPABILITIES.map((group) => (
                  <div key={group.index} className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-text">
                        {group.title}
                      </h3>
                      <span className="font-mono text-xs text-brass">
                        {group.index}
                      </span>
                    </div>
                    <p className="text-xs text-muted leading-relaxed">
                      {group.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-2.5 py-1 rounded-md bg-bg border border-border text-text"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
