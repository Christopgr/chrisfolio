"use client";

import AnimatedSection from "./AnimatedSection";
import { EXPERIENCES, ProjectSlug } from "@/data/portfolio";

interface ExperienceProps {
  onSelectProject: (slug: ProjectSlug) => void;
}

export default function Experience({ onSelectProject }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-b border-border relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimatedSection>
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
              03 / Career Ledger
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-text">
              Work{" "}
              <span className="font-display italic text-accent">
                Experience
              </span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="border-t border-border">
          {EXPERIENCES.map((exp, i) => (
            <AnimatedSection key={exp.company} delay={i * 0.06}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-7 border-b border-border items-start">
                {/* Col 1: Period & Context */}
                <div className="lg:col-span-3 space-y-1">
                  <div
                    className={`inline-flex items-center gap-2 font-mono text-xs ${
                      exp.current ? "text-accent font-medium" : "text-text"
                    }`}
                  >
                    {exp.current && (
                      <span className="w-2 h-2 rounded-full bg-accent live-dot" />
                    )}
                    <span>{exp.period}</span>
                  </div>
                  <p className="text-xs text-muted">{exp.context}</p>
                </div>

                {/* Col 2: Role, Company & Stack */}
                <div className="lg:col-span-4 space-y-1.5">
                  <h3 className="text-lg font-medium text-text">{exp.role}</h3>
                  <p className="text-sm font-medium text-subtle">
                    {exp.company}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2 py-0.5 rounded border border-border text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Col 3: Description & Cross-linked Project Chips */}
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm text-subtle leading-relaxed">
                    {exp.description}
                  </p>
                  {exp.linkedProjects && exp.linkedProjects.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {exp.linkedProjects.map((link) => (
                        <button
                          key={link.slug}
                          type="button"
                          onClick={() => onSelectProject(link.slug)}
                          className="text-xs px-2.5 py-1 rounded-full bg-surface border border-border text-text hover:border-accent hover:text-accent transition-colors cursor-pointer"
                        >
                          {link.label} <span aria-hidden="true">↗</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
