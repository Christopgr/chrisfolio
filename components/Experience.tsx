import { EXPERIENCES } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="w-full">
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 items-start">
          {/* Left rail */}
          <div className="md:col-span-3 md:pt-1">
            <h2 className="text-sm font-medium text-text">Experience</h2>
          </div>

          {/* Right rail chronological list */}
          <div className="md:col-span-9 space-y-8">
            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="space-y-1.5 max-w-[60ch]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-[15.5px] font-medium text-text">
                    {exp.role},{" "}
                    <span className="font-normal text-subtle">
                      {exp.company}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-muted tabular">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-subtle leading-[1.68]">
                  {exp.description}
                </p>

                <p
                  className="font-mono text-xs text-muted pt-0.5"
                  translate="no"
                >
                  {exp.stack}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
