import { STACK_GROUPS } from "@/data/portfolio";

export default function About() {
  return (
    <section id="background" className="w-full">
      {/* Technical Stack Band */}
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 items-start">
          <div className="md:col-span-3 md:pt-0.5">
            <h2 className="text-sm font-medium text-text">Stack</h2>
          </div>

          <div className="md:col-span-9 divide-y divide-border border-t border-b border-border">
            {STACK_GROUPS.map((group) => (
              <div
                key={group.label}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-y-1 sm:gap-x-4 text-sm"
              >
                <span className="sm:col-span-4 text-muted">{group.label}</span>
                <span className="sm:col-span-8 text-text" translate="no">
                  {group.items}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Prose Band */}
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 items-start">
          <div className="md:col-span-3 md:pt-0.5">
            <h2 className="text-sm font-medium text-text">Background</h2>
          </div>

          <div className="md:col-span-9 space-y-4 text-[15px] text-subtle leading-[1.72] max-w-[60ch]">
            <p>
              Based in Athens, Greece. Most of my engineering career has focused
              on systems where correctness and day-to-day reliability matter:
              investment platform APIs at{" "}
              <span className="text-text">Wealthyhood</span>, and before that,
              custom e-commerce engines, large product catalogs, payment
              integrations, and ERP pipelines at{" "}
              <span className="text-text">SLEED</span>.
            </p>
            <p>
              Outside of software, I co-own my family’s packaging business. Our
              family has operated in the sector for over 25 years, and much of
              my early working life was spent there — sales, design, deliveries,
              partner relations, and navigating Greece’s financial crisis. Today
              I help with administration, imports, and the occasional delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
