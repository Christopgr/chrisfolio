"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import ProjectVisual from "./ProjectVisual";
import { PROJECTS, ProjectCategory, ProjectSlug } from "@/data/portfolio";

type FilterOption = "all" | ProjectCategory;

const filters: { label: string; value: FilterOption }[] = [
  { label: "All (5)", value: "all" },
  { label: "Fintech", value: "fintech" },
  { label: "E-Commerce", value: "ecommerce" },
  { label: "ERP & Integrations", value: "erp" },
];

interface ProjectsProps {
  onSelectProject: (slug: ProjectSlug) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  const flagship = visibleProjects.find((p) => p.flagship);
  const gridProjects = visibleProjects.filter((p) => !p.flagship);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-b border-border relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
                01 / Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-text">
                Production systems &amp;{" "}
                <span className="font-display italic text-accent">
                  flagship brands
                </span>
              </h2>
            </div>

            {/* Category filter pills */}
            <div
              role="group"
              aria-label="Filter projects by domain"
              className="flex flex-wrap items-center gap-2"
            >
              {filters.map((f) => {
                const isActive = activeFilter === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => setActiveFilter(f.value)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-text text-surface"
                        : "bg-surface text-subtle border border-border hover:border-border-strong hover:text-text"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* Flagship Feature Card (Wealthyhood) */}
        {flagship && (
          <AnimatedSection className="mb-7">
            <article
              onClick={() => onSelectProject(flagship.slug)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(flagship.slug);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${flagship.title} case study`}
              className="editorial-card rounded-2xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left narrative */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-accent-soft text-accent font-medium">
                        Current Role · Flagship
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {flagship.url}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-text">
                        {flagship.title}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-wider text-brass mt-1">
                        {flagship.brand}
                      </p>
                    </div>

                    <p className="text-sm text-subtle leading-relaxed">
                      {flagship.summary}
                    </p>

                    <div className="p-3.5 rounded-xl bg-bg border border-border text-xs space-y-1">
                      <div className="font-mono uppercase tracking-wider text-muted">
                        Scope Owned
                      </div>
                      <div className="font-medium text-text">
                        {flagship.ownership}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
                    <div className="flex flex-wrap gap-1.5">
                      {flagship.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded-full bg-bg border border-border text-subtle"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-accent">
                      Case Study <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>

                {/* Right bespoke visual stage */}
                <div className="lg:col-span-7">
                  <ProjectVisual
                    slug={flagship.slug}
                    url={flagship.url}
                    via={flagship.via}
                  />
                </div>
              </div>
            </article>
          </AnimatedSection>
        )}

        {/* 2x2 Editorial Bento Grid */}
        {gridProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {gridProjects.map((project, index) => (
              <AnimatedSection key={project.slug} delay={index * 0.06}>
                <article
                  onClick={() => onSelectProject(project.slug)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project.slug);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${project.title} case study`}
                  className="editorial-card rounded-2xl overflow-hidden flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ProjectVisual
                    slug={project.slug}
                    url={project.url}
                    via={project.via}
                  />

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-medium text-text">
                          {project.title}
                        </h3>
                        <span className="text-xs font-medium text-accent shrink-0">
                          Details <span aria-hidden="true">→</span>
                        </span>
                      </div>
                      <p className="font-mono text-xs uppercase tracking-wider text-brass">
                        {project.brand}
                      </p>
                      <p className="text-sm text-subtle leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-border">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded-full bg-bg border border-border text-subtle"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
