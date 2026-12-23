"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface FloatingDockProps {
  onOpenCommand: () => void;
}

const dockLinks = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "story", label: "Story" },
  { id: "contact", label: "Contact" },
];

export default function FloatingDock({ onOpenCommand }: FloatingDockProps) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>("work");

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 360);

      for (const item of [...dockLinks].reverse()) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveId(item.id);
            break;
          }
        }
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick navigation"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-2 py-1.5 rounded-full bg-obsidian/92 backdrop-blur-md border border-obsidian-border shadow-xl flex items-center gap-1"
        >
          {dockLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-paper text-obsidian"
                    : "text-[#c4c0b8] hover:text-paper"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <span
            className="w-px h-4 bg-obsidian-border mx-1"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="px-2.5 py-1.5 rounded-full font-mono text-xs text-[#c4c0b8] hover:text-paper hover:bg-obsidian-surface transition-colors cursor-pointer"
          >
            ⌘K
          </button>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
