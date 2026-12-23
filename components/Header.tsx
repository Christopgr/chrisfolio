import { SITE_INFO } from "@/data/portfolio";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Background", href: "#background" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="w-full">
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-border">
        <a
          href="#top"
          className="font-serif text-[21px] font-medium tracking-[-0.015em] text-text hover:text-accent transition-colors"
        >
          {SITE_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-subtle"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-text transition-colors py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
