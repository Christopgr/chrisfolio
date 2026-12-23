"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { SITE_INFO } from "@/data/portfolio";

const TOPICS = [
  "Say Hello",
  "Engineering Chat",
  "Fintech / Commerce",
  "Advisory",
] as const;

const channels = [
  {
    label: "LinkedIn",
    value: SITE_INFO.linkedinHandle,
    href: SITE_INFO.linkedin,
  },
  {
    label: "GitHub",
    value: SITE_INFO.githubHandle,
    href: SITE_INFO.github,
  },
  {
    label: "Mailto",
    value: "Open mail app",
    href: `mailto:${SITE_INFO.email}`,
  },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [copied, setCopied] = useState(false);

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
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimatedSection>
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-brass mb-2">
              04 / Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-text">
              Start a{" "}
              <span className="font-display italic text-accent">
                conversation
              </span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Availability, Copy Email & Channels */}
          <AnimatedSection delay={0.08} className="lg:col-span-5 space-y-6">
            <p className="text-sm sm:text-base text-subtle leading-relaxed">
              There is low availability for new projects, but I am always open
              to a good conversation. Feel free to reach out.
            </p>

            {/* Quick Copy Email Box */}
            <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono text-xs text-muted">Direct Email</div>
                <div className="text-sm font-medium text-text truncate">
                  {SITE_INFO.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-bg border border-border-strong text-text hover:border-text transition-colors shrink-0 cursor-pointer"
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>

            {/* Hairline Channel Links */}
            <div className="border-t border-border">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={
                    channel.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    channel.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center justify-between py-3.5 border-b border-border hover:border-border-strong transition-colors text-sm"
                >
                  <span className="font-mono text-xs text-muted w-24">
                    {channel.label}
                  </span>
                  <span className="flex-1 font-medium text-text group-hover:text-accent transition-colors">
                    {channel.value}
                  </span>
                  <span
                    className="text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* Right: Architectural Message Card */}
          <AnimatedSection delay={0.16} className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="font-mono text-xs uppercase tracking-wider text-brass">
                  Quick Note
                </span>
                <span className="text-xs text-muted">
                  Direct to {SITE_INFO.email}
                </span>
              </div>

              {status === "sent" ? (
                <div className="text-center py-10 space-y-2.5">
                  <div className="w-10 h-10 rounded-full bg-accent text-white mx-auto flex items-center justify-center text-sm">
                    ✓
                  </div>
                  <p className="text-base font-medium text-text">
                    Message sent!
                  </p>
                  <p className="text-sm text-subtle">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-xs font-medium text-accent hover:underline underline-offset-4 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  {/* Selectable topic chips */}
                  <div className="mb-5">
                    <span className="block text-xs text-muted mb-2">
                      Topic
                    </span>
                    <div
                      role="group"
                      aria-label="Message topic"
                      className="flex flex-wrap gap-2"
                    >
                      {TOPICS.map((item) => {
                        const selected = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            aria-pressed={selected}
                            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                              selected
                                ? "bg-text text-surface"
                                : "bg-bg border border-border text-subtle hover:border-border-strong hover:text-text"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="hidden"
                      name="access_key"
                      value={SITE_INFO.web3FormsKey}
                    />
                    <input
                      type="hidden"
                      name="subject"
                      value={`[${topic}] New message from christopalis.com`}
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
                          placeholder="Your name"
                          required
                          className="w-full bg-bg border border-border rounded-xl px-3.5 py-2.5 text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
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
                          placeholder="you@domain.com"
                          required
                          className="w-full bg-bg border border-border rounded-xl px-3.5 py-2.5 text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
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
                        placeholder="Your message..."
                        required
                        className="w-full bg-bg border border-border rounded-xl px-3.5 py-2.5 text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors resize-none"
                      />
                    </div>

                    {status === "error" && (
                      <p className="text-accent text-xs font-medium">
                        Something went wrong. Please try again or email me
                        directly.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full px-6 py-3 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-dim transition-colors duration-200 disabled:opacity-60 cursor-pointer"
                    >
                      {status === "sending" ? "Sending..." : "Send Message →"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
