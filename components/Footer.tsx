import { SITE_INFO } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="w-full mt-auto">
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 py-8 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
        <span className="tabular">
          &copy; {new Date().getFullYear()} {SITE_INFO.name}
        </span>
        <span>{SITE_INFO.location}</span>
      </div>
    </footer>
  );
}
