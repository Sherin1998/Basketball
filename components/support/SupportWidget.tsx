"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { colors, gradients } from "@/lib/design-system";
import { customerSupport } from "@/lib/contact-data";
import { supportWidgetCopy } from "@/lib/support-widget-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function SupportIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M12 2a8 8 0 0 0-8 8v3.5c0 .83.67 1.5 1.5 1.5H7v3.8l4.2-2.4c.25-.14.53-.22.8-.22H12a8 8 0 0 0 0-16Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 10h5M9.5 13h3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SupportWidget() {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target)) return;
      const launcher = document.getElementById("support-widget-launcher");
      if (launcher?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedQuery = query.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError("Please enter a valid email.");
      return;
    }
    if (!trimmedQuery) {
      setError("Please enter your query.");
      return;
    }

    const subject = encodeURIComponent(
      `Support request from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nQuery:\n${trimmedQuery}`
    );
    window.location.href = `mailto:${customerSupport.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setQuery("");
    setError(null);
  };

  return (
    <div
      ref={panelRef}
      className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 md:bottom-6 md:right-6"
      aria-live="polite"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key="support-card"
            id="support-widget-panel"
            role="dialog"
            aria-labelledby="support-widget-title"
            initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="relative w-[min(100vw-2.5rem,22rem)] overflow-hidden rounded-2xl border border-border bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)]"
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-80"
              style={{ background: gradients.heroBallGlow }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: `
                  linear-gradient(${colors.navy.DEFAULT}22 1px, transparent 1px),
                  linear-gradient(90deg, ${colors.navy.DEFAULT}22 1px, transparent 1px)
                `,
                backgroundSize: "20px 20px",
              }}
              aria-hidden
            />

            <div className="relative border-b border-white/10 bg-primary px-5 py-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-label text-[0.6rem] font-bold uppercase tracking-[0.2em] text-accent">
                    24/7 Support
                  </p>
                  <h2
                    id="support-widget-title"
                    className="mt-1 font-display text-xl uppercase tracking-wide text-white"
                  >
                    {supportWidgetCopy.title}
                  </h2>
                  <p className="mt-1 text-xs text-white/70">
                    {supportWidgetCopy.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-accent hover:text-white"
                  aria-label="Close support panel"
                >
                  <span aria-hidden>×</span>
                </button>
              </div>
            </div>

            <div className="relative px-5 py-4">
              {submitted ? (
                <div className="rounded-xl border border-success/30 bg-success/5 px-4 py-4">
                  <p className="font-display text-lg uppercase text-primary">
                    {supportWidgetCopy.successTitle}
                  </p>
                  <p className="mt-2 text-sm text-secondary">
                    {supportWidgetCopy.successBody}
                  </p>
                  <a
                    href={`tel:${customerSupport.phoneTel}`}
                    className="mt-3 block text-sm font-semibold text-accent-deep hover:underline"
                  >
                    {customerSupport.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 font-label text-xs font-bold uppercase tracking-[0.14em] text-primary hover:text-accent-deep"
                  >
                    New query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                  <div>
                    <label
                      htmlFor="support-widget-name"
                      className="font-label text-[0.65rem] font-bold uppercase tracking-[0.12em] text-black"
                    >
                      Name
                    </label>
                    <input
                      id="support-widget-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-primary focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="support-widget-email"
                      className="font-label text-[0.65rem] font-bold uppercase tracking-[0.12em] text-black"
                    >
                      Email
                    </label>
                    <input
                      id="support-widget-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-primary focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="support-widget-query"
                      className="font-label text-[0.65rem] font-bold uppercase tracking-[0.12em] text-black"
                    >
                      Query
                    </label>
                    <textarea
                      id="support-widget-query"
                      required
                      rows={3}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="How can we help?"
                      className="mt-1.5 w-full resize-none rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-primary focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  {error && (
                    <p className="text-xs text-accent-deep" role="alert">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full rounded-full bg-primary py-2.5 font-label text-sm font-bold text-white transition-colors hover:bg-navy-footer"
                  >
                    {supportWidgetCopy.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        id="support-widget-launcher"
        type="button"
        aria-expanded={open}
        aria-controls="support-widget-panel"
        aria-label={supportWidgetCopy.buttonLabel}
        onClick={() => setOpen((o) => !o)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[0_12px_32px_-8px_rgba(15,23,42,0.45)] transition-[box-shadow,transform] hover:bg-navy-footer hover:shadow-[0_16px_40px_-10px_rgba(249,115,22,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        whileHover={reducedMotion ? undefined : { scale: 1.06 }}
        whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      >
        {!reducedMotion && (
          <>
            <span
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-accent/70 animate-ping opacity-40"
              aria-hidden
            />
            <span
              className="pointer-events-none absolute -inset-1 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: `radial-gradient(circle, ${colors.accent.DEFAULT}55 0%, transparent 70%)`,
              }}
              aria-hidden
            />
          </>
        )}
        <motion.span
          animate={open ? { rotate: 90, opacity: 0 } : { rotate: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="absolute"
        >
          <SupportIcon />
        </motion.span>
        <motion.span
          animate={open ? { rotate: 0, opacity: 1 } : { rotate: -90, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute text-xl font-light"
          aria-hidden
        >
          ×
        </motion.span>
      </motion.button>
    </div>
  );
}
