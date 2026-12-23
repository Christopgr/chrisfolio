"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, ProjectSlug, SITE_INFO } from "@/data/portfolio";
import { ArrowUpRightIcon, CloseIcon, CopyIcon, SearchIcon } from "./Icons";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
  external?: boolean;
  copy?: boolean;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (slug: ProjectSlug) => void;
  onCopyEmail: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `project-${p.slug}`,
      group: "Systems",
      label: `Inspect ${p.title}`,
      hint: p.domainLabel,
      action: () => {
        onClose();
        onSelectProject(p.slug);
      },
    }));

    const navItems: CommandItem[] = [
      {
        id: "nav-work",
        group: "Navigate",
        label: "Selected work",
        hint: "#work",
        action: () => {
          onClose();
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Experience & stack",
        hint: "#experience",
        action: () => {
          onClose();
          document
            .getElementById("experience")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-story",
        group: "Navigate",
        label: "Background",
        hint: "#story",
        action: () => {
          onClose();
          document.getElementById("story")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact",
        hint: "#contact",
        action: () => {
          onClose();
          document
            .getElementById("contact")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
    ];

    const quickItems: CommandItem[] = [
      {
        id: "act-email",
        group: "Connect",
        label: `Copy ${SITE_INFO.email}`,
        hint: "Email",
        copy: true,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Connect",
        label: "Open GitHub",
        hint: "christopgr",
        external: true,
        action: () => {
          onClose();
          window.open(SITE_INFO.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "Connect",
        label: "Open LinkedIn",
        hint: "christopgr",
        external: true,
        action: () => {
          onClose();
          window.open(SITE_INFO.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...projectItems, ...navItems, ...quickItems];
  }, [onClose, onCopyEmail, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setQuery("");
        setActiveIndex(0);
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        setQuery("");
        setActiveIndex(0);
        filtered[activeIndex].action();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          className="fixed inset-0 z-50 bg-obsidian/55 backdrop-blur-[3px] flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-2xl bg-paper text-ink border border-line-strong shadow-2xl overflow-hidden"
          >
            {/* Search bar */}
            <div className="px-4 py-3.5 border-b border-line flex items-center gap-3">
              <SearchIcon className="w-4 h-4 text-ink-muted shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to a system, section, or action…"
                aria-label="Search commands"
                className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command menu"
                className="p-1 text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto py-2 overscroll-contain">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-ink-muted">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const showGroupHeader =
                    idx === 0 || filtered[idx - 1].group !== item.group;
                  return (
                    <div key={item.id}>
                      {showGroupHeader && (
                        <p className="px-4 pt-2.5 pb-1 text-xs font-medium text-ink-muted">
                          {item.group}
                        </p>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-4 text-sm transition-colors cursor-pointer ${
                          isActive
                            ? "bg-obsidian text-paper"
                            : "text-ink hover:bg-paper-alt"
                        }`}
                      >
                        <span className="truncate font-medium">
                          {item.label}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-xs shrink-0 ${
                            isActive ? "text-[#b8b4ac]" : "text-ink-muted"
                          }`}
                        >
                          <span>{item.hint}</span>
                          {item.external && (
                            <ArrowUpRightIcon className="w-3 h-3" />
                          )}
                          {item.copy && <CopyIcon className="w-3 h-3" />}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2.5 border-t border-line bg-paper-alt flex items-center justify-between text-xs text-ink-muted">
              <span>Arrow keys to navigate, Enter to run</span>
              <span className="font-mono">Esc</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
