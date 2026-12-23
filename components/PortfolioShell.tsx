"use client";

import { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import Projects from "./Projects";
import About from "./About";
import Experience from "./Experience";
import Contact from "./Contact";
import Footer from "./Footer";
import CaseStudyDrawer from "./CaseStudyDrawer";
import { PROJECTS, ProjectSlug } from "@/data/portfolio";

export default function PortfolioShell() {
  const [selectedSlug, setSelectedSlug] = useState<ProjectSlug | null>(null);

  const selectedProject = selectedSlug
    ? PROJECTS.find((p) => p.slug === selectedSlug) ?? null
    : null;

  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero onSelectProject={setSelectedSlug} />
        <Projects onSelectProject={setSelectedSlug} />
        <About />
        <Experience onSelectProject={setSelectedSlug} />
        <Contact />
      </main>
      <Footer />
      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedSlug(null)}
      />
    </>
  );
}
