"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_INFO } from "@/data/portfolio";
import { ArrowUpRightIcon, CheckIcon, ChevronIcon, CopyIcon } from "./Icons";

export default function Contact() {
  const [formOpen, setFormOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE_INFO.email}`;
    }
  }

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
    <section id="contact" className="w-full">
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 items-start">
          <div className="md:col-span-3 md:pt-0.5">
            <h2 className="text-sm font-medium text-text">Contact</h2>
          </div>

          <div className="md:col-span-9 space-y-6 max-w-[60ch]">
            <p className="text-[15px] text-subtle leading-[1.68]">
              Low availability for new projects, though I am always open to a
              good conversation.
            </p>

            {/* Clean hairline links */}
            <div className="divide-y divide-border border-t border-b border-border text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-6 min-w-0">
                  <span className="text-muted w-16 shrink-0">Email</span>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-text hover:text-accent transition-colors truncate"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs text-subtle hover:text-text transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <CheckIcon className="w-3.5 h-3.5 text-accent" />
                  ) : (
                    <CopyIcon className="w-3.5 h-3.5 text-muted" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-baseline gap-6 min-w-0">
                  <span className="text-muted w-16 shrink-0">GitHub</span>
                  <span className="text-text group-hover:text-accent transition-colors truncate">
                    christopgr
                  </span>
                </div>
                <ArrowUpRightIcon className="w-3.5 h-3.5 text-muted group-hover:text-accent transition-colors shrink-0" />
              </a>

              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-baseline gap-6 min-w-0">
                  <span className="text-muted w-16 shrink-0">LinkedIn</span>
                  <span className="text-text group-hover:text-accent transition-colors truncate">
                    christopgr
                  </span>
                </div>
                <ArrowUpRightIcon className="w-3.5 h-3.5 text-muted group-hover:text-accent transition-colors shrink-0" />
              </a>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? "Email copied to clipboard." : ""}
            </span>

            {/* Progressive disclosure inline message form */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setFormOpen((prev) => !prev)}
                aria-expanded={formOpen}
                aria-controls="inline-contact-form"
                className="inline-flex items-center gap-2 text-sm font-medium text-text hover:text-accent transition-colors cursor-pointer"
              >
                <span>Write a direct message</span>
                <ChevronIcon
                  className={`w-3.5 h-3.5 text-muted transition-transform duration-200 ${
                    formOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {formOpen && (
                  <motion.div
                    id="inline-contact-form"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-5">
                      {status === "sent" ? (
                        <div
                          role="status"
                          aria-live="polite"
                          className="rounded-lg bg-surface border border-border p-5 space-y-2"
                        >
                          <p className="text-sm font-medium text-text">
                            Message sent.
                          </p>
                          <p className="text-sm text-subtle">
                            Thanks for writing. I’ll reply to your email soon.
                          </p>
                          <button
                            type="button"
                            onClick={() => setStatus("idle")}
                            className="text-xs text-accent hover:underline underline-offset-4 cursor-pointer"
                          >
                            Send another message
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
                                htmlFor="contact-name"
                                className="block text-xs font-medium text-subtle mb-1.5"
                              >
                                Name
                              </label>
                              <input
                                id="contact-name"
                                type="text"
                                name="name"
                                autoComplete="name"
                                placeholder="Alex Papadopoulos…"
                                required
                                className="w-full rounded-md bg-bg border border-border-strong px-3 py-2 text-sm text-text placeholder:text-muted/80 focus:border-accent transition-colors"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="contact-email"
                                className="block text-xs font-medium text-subtle mb-1.5"
                              >
                                Email
                              </label>
                              <input
                                id="contact-email"
                                type="email"
                                name="email"
                                autoComplete="email"
                                spellCheck={false}
                                placeholder="alex@company.com…"
                                required
                                className="w-full rounded-md bg-bg border border-border-strong px-3 py-2 text-sm text-text placeholder:text-muted/80 focus:border-accent transition-colors"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="contact-message"
                              className="block text-xs font-medium text-subtle mb-1.5"
                            >
                              Message
                            </label>
                            <textarea
                              id="contact-message"
                              name="message"
                              rows={4}
                              placeholder="What would you like to discuss…"
                              required
                              className="w-full rounded-md bg-bg border border-border-strong px-3 py-2 text-sm text-text placeholder:text-muted/80 focus:border-accent transition-colors resize-y"
                            />
                          </div>

                          {status === "error" && (
                            <p
                              role="alert"
                              className="text-xs text-accent font-medium"
                            >
                              Message could not be sent. Retry or email{" "}
                              {SITE_INFO.email} directly.
                            </p>
                          )}

                          <button
                            type="submit"
                            disabled={status === "sending"}
                            className="px-4 py-2 rounded-md bg-text text-bg text-sm font-medium hover:bg-accent transition-colors disabled:opacity-60 cursor-pointer"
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
  );
}
