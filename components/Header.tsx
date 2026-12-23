"use client";

import { SITE_INFO } from "@/data/portfolio";

interface HeaderProps {
  onOpenCommand: () => void;
}

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Story", href: "#story" },
  { label: "Contact", href: "#contact" },
];

export default function Header({ onOpenCommand }: HeaderProps) {
  return (
    <header className="relative z-20 w-full border-b border-line">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-serif text-[22px] tracking-[-0.02em] text-ink hover:text-clay transition-colors whitespace-nowrap"
        >
          {SITE_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-7 text-sm text-ink-secondary"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-ink transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-line-strong bg-paper/80 text-xs text-ink-secondary hover:border-ink hover:text-ink transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Menu</span>
            <kbd className="font-mono text-xs text-ink">⌘K</kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
