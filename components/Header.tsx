"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_INFO } from "@/data/portfolio";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Story", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [athensTime, setAthensTime] = useState<string>("");

  useEffect(() => {
    function updateClock() {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Athens",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setAthensTime(formatted);
      } catch {
        setAthensTime("");
      }
    }

    updateClock();
    const id = setInterval(updateClock, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-bg/85 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Wordmark + Live Athens Clock */}
        <div className="flex items-center gap-4 min-w-0">
          <a
            href="#top"
            className="font-logo text-2xl sm:text-[26px] tracking-tight text-text hover:opacity-75 transition-opacity whitespace-nowrap"
          >
            {SITE_INFO.name}
          </a>
          <span className="hidden lg:inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full bg-surface border border-border text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-brass live-dot" />
            <span>ATHENS{athensTime ? ` · ${athensTime}` : ""}</span>
          </span>
        </div>

        {/* Center: Desktop inline navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm text-subtle hover:text-text transition-colors py-1"
            >
              <span>{link.label}</span>
              <span className="absolute left-0 bottom-0 w-full h-px bg-text origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
            </a>
          ))}
        </nav>

        {/* Right: Primary CTA (Desktop) */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-text text-surface text-xs font-medium hover:bg-accent transition-colors duration-200"
          >
            <span>Let&apos;s Talk</span>
            <svg
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-medium text-text"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className="flex flex-col gap-1" aria-hidden="true">
            <span
              className={`block w-3.5 h-[1.5px] bg-text transition-transform duration-200 ${
                menuOpen ? "rotate-45 translate-y-[2.75px]" : ""
              }`}
            />
            <span
              className={`block w-3.5 h-[1.5px] bg-text transition-transform duration-200 ${
                menuOpen ? "-rotate-45 -translate-y-[2.75px]" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-border bg-bg"
          >
            <nav
              aria-label="Mobile navigation"
              className="px-5 py-6 flex flex-col gap-4"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-3xl text-text hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 mt-2 border-t border-border flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-muted">
                  Athens, Greece{athensTime ? ` · ${athensTime}` : ""}
                </span>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-white text-xs font-medium"
                >
                  <span>Let&apos;s Talk</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
