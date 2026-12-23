"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_INFO } from "@/data/portfolio";
import { ArrowUpRightIcon, ChevronIcon, CopyIcon } from "./Icons";

interface StoryAndContactProps {
  onCopyEmail: () => void;
}

export default function StoryAndContact({
  onCopyEmail,
}: StoryAndContactProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* Background / Story Section */}
      <section id="story" className="py-20 sm:py-28 border-b border-line">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-serif text-[28px] sm:text-[36px] font-light leading-[1.22] tracking-[-0.02em] text-ink">
                Engineering shaped by real business operations — not just code
                in isolation.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[15.5px] sm:text-base text-ink-secondary leading-[1.72] max-w-[58ch]">
              <p>
                I live and work in Athens, Greece. At{" "}
                <span className="text-ink font-medium">Wealthyhood</span>, I
                build full-stack investment platform features with a primary
                focus on the TypeScript and MongoDB API layer. Before fintech, I
                spent nearly five years at{" "}
                <span className="text-ink font-medium">SLEED</span> building
                e-commerce platforms, search engines, payment pipelines, and ERP
                integrations for brands like Lacoste, Politeia, AntetokounBros,
                and Bodytalk.
              </p>
              <p>
                Outside software, I co-own my family’s packaging business. My
                family has operated in the packaging sector for over 25 years,
                and most of my early working life was spent there — sales,
                designing, deliveries, partner relations, and navigating
                Greece’s financial crisis. Today I help with administration,
                imports, and the occasional delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bold Awwwards Closing Contact Band */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-[48px] sm:text-[68px] font-light tracking-[-0.03em] leading-[1.02] text-ink">
                Let’s talk.
              </h2>
              <p className="text-base text-ink-secondary leading-[1.68] max-w-[44ch]">
                Availability for new projects is currently low, though I am
                always open to a good conversation with founders, CTOs, and
                engineers.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-obsidian text-paper text-sm font-medium hover:bg-clay transition-colors cursor-pointer"
                >
                  <CopyIcon className="w-3.5 h-3.5" />
                  <span>Copy {SITE_INFO.email}</span>
                </button>

                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-line-strong text-sm font-medium text-ink hover:border-ink transition-colors"
                >
                  <span>Open mail app</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              {/* Hairline social channels */}
              <div className="border-t border-line-strong divide-y divide-line text-sm">
                <a
                  href={SITE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <span className="text-ink-muted">GitHub</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-ink group-hover:text-clay transition-colors">
                    <span>github.com/christopgr</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </span>
                </a>
                <a
                  href={SITE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <span className="text-ink-muted">LinkedIn</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-ink group-hover:text-clay transition-colors">
                    <span>linkedin.com/in/christopgr</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>

              {/* Clean expandable direct note */}
              <div>
                <button
                  type="button"
                  onClick={() => setFormOpen((prev) => !prev)}
                  aria-expanded={formOpen}
                  aria-controls="direct-message-panel"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-clay transition-colors cursor-pointer"
                >
                  <span>Send a direct note here</span>
                  <ChevronIcon
                    className={`w-3.5 h-3.5 text-ink-muted transition-transform duration-200 ${
                      formOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {formOpen && (
                    <motion.div
                      id="direct-message-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5">
                        {status === "sent" ? (
                          <div
                            role="status"
                            aria-live="polite"
                            className="rounded-xl bg-paper-alt border border-line-strong p-5 space-y-2"
                          >
                            <p className="text-sm font-medium text-ink">
                              Message sent.
                            </p>
                            <p className="text-sm text-ink-secondary">
                              Thanks for writing. I’ll reply to your email soon.
                            </p>
                            <button
                              type="button"
                              onClick={() => setStatus("idle")}
                              className="text-xs font-medium text-clay hover:underline underline-offset-4 cursor-pointer"
                            >
                              Send another note
                            </button>
                          </div>
                        ) : (
                          <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                              type="hidden"
                              name="access_key"
                              value={SITE_INFO.web3FormsKey}
                            />
                            <input
                              type="hidden"
                              name="subject"
                              value="New message from christopalis.com"
                            />
                            <input
                              type="checkbox"
                              name="botcheck"
                              className="hidden"
                              tabIndex={-1}
                              autoComplete="off"
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label
                                  htmlFor="note-name"
                                  className="block text-xs font-medium text-ink-secondary mb-1.5"
                                >
                                  Name
                                </label>
                                <input
                                  id="note-name"
                                  type="text"
                                  name="name"
                                  autoComplete="name"
                                  placeholder="Your name…"
                                  required
                                  className="w-full rounded-lg bg-paper border border-line-strong px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-clay transition-colors"
                                />
                              </div>
                              <div>
                                <label
                                  htmlFor="note-email"
                                  className="block text-xs font-medium text-ink-secondary mb-1.5"
                                >
                                  Email
                                </label>
                                <input
                                  id="note-email"
                                  type="email"
                                  name="email"
                                  autoComplete="email"
                                  spellCheck={false}
                                  placeholder="you@company.com…"
                                  required
                                  className="w-full rounded-lg bg-paper border border-line-strong px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-clay transition-colors"
                                />
                              </div>
                            </div>

                            <div>
                              <label
                                htmlFor="note-message"
                                className="block text-xs font-medium text-ink-secondary mb-1.5"
                              >
                                Message
                              </label>
                              <textarea
                                id="note-message"
                                name="message"
                                rows={4}
                                placeholder="What are you building…"
                                required
                                className="w-full rounded-lg bg-paper border border-line-strong px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-clay transition-colors resize-y"
                              />
                            </div>

                            {status === "error" && (
                              <p
                                role="alert"
                                className="text-xs font-medium text-clay"
                              >
                                Could not send message. Retry or email{" "}
                                {SITE_INFO.email} directly.
                              </p>
                            )}

                            <button
                              type="submit"
                              disabled={status === "sending"}
                              className="px-5 py-2.5 rounded-full bg-obsidian text-paper text-sm font-medium hover:bg-clay transition-colors disabled:opacity-60 cursor-pointer"
                            >
                              {status === "sending" ? "Sending…" : "Send message"}
                            </button>
                          </form>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Colophon Footer */}
      <footer className="border-t border-line pb-24 sm:pb-12 pt-8">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-10 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
          <span className="tabular">
            &copy; {new Date().getFullYear()} {SITE_INFO.name}
          </span>
          <span>{SITE_INFO.location}</span>
        </div>
      </footer>
    </>
  );
}
