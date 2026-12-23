import { SITE_INFO } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-alt py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <span className="font-logo text-base text-text">
            {SITE_INFO.name}
          </span>
          <span className="text-border-strong" aria-hidden="true">
            ·
          </span>
          <span className="text-muted">
            Crafted in {SITE_INFO.location}{" "}
            <span className="text-accent">&lt;3</span>
          </span>
        </div>

        <p className="text-muted">
          &copy; {new Date().getFullYear()} {SITE_INFO.name}
        </p>

        <div className="flex items-center gap-5 text-subtle">
          <a
            href={SITE_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={SITE_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text transition-colors"
          >
            GitHub
          </a>
          <a
            href={`mailto:${SITE_INFO.email}`}
            className="hover:text-text transition-colors"
          >
            Email
          </a>
          <a
            href="#top"
            className="font-mono px-2.5 py-1 rounded-full border border-border bg-surface text-text hover:border-border-strong transition-colors"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
