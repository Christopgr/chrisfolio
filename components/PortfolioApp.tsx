"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, ProjectSlug, SITE_INFO } from "@/data/portfolio";
import Header from "./Header";
import Hero from "./Hero";
import WorkIndex from "./WorkIndex";
import DarkChapter from "./DarkChapter";
import StoryAndContact from "./StoryAndContact";
import DossierSheet from "./DossierSheet";
import CommandPalette from "./CommandPalette";
import FloatingDock from "./FloatingDock";
import { CheckIcon } from "./Icons";

export default function PortfolioApp() {
  const [selectedSlug, setSelectedSlug] = useState<ProjectSlug | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const selectedProject = selectedSlug
    ? PROJECTS.find((p) => p.slug === selectedSlug) ?? null
    : null;

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2200);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      showToast(`Copied ${SITE_INFO.email}`);
    } catch {
      window.location.href = `mailto:${SITE_INFO.email}`;
    }
  }, [showToast]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Header onOpenCommand={() => setCommandOpen(true)} />

      <main id="main-content" className="flex-1">
        <Hero onCopyEmail={handleCopyEmail} />
        <WorkIndex onSelectProject={setSelectedSlug} />
        <DarkChapter onSelectProject={setSelectedSlug} />
        <StoryAndContact onCopyEmail={handleCopyEmail} />
      </main>

      <FloatingDock onOpenCommand={() => setCommandOpen(true)} />

      <DossierSheet
        project={selectedProject}
        onClose={() => setSelectedSlug(null)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedSlug}
        onCopyEmail={handleCopyEmail}
      />

      {/* Sonner-inspired minimalist floating toast */}
      <div
        aria-live="polite"
        className="fixed top-5 right-5 z-50 pointer-events-none"
      >
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-obsidian text-paper border border-obsidian-border shadow-xl text-xs font-medium"
            >
              <CheckIcon className="w-3.5 h-3.5 text-clay" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
