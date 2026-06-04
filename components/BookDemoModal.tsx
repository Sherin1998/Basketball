"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  DEMO_BOOKING_EMAIL,
  demoCopy,
  demoFormFields,
} from "@/lib/demo-data";

type BookDemoModalProps = {
  open: boolean;
  onClose: () => void;
  /** Match the button that opened the modal */
  appearance?: "accent" | "navy";
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function BookDemoModal({
  open,
  onClose,
  appearance = "accent",
}: BookDemoModalProps) {
  const isNavy = appearance === "navy";
  const headerClass = isNavy
    ? "border-b border-border bg-gradient-to-r from-primary to-navy-footer px-6 py-5"
    : "border-b border-border bg-gradient-to-r from-accent to-accent-deep px-6 py-5";
  const submitClass = isNavy
    ? "flex-1 rounded-full bg-primary py-2.5 font-label text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.45)] transition-colors hover:bg-navy-footer"
    : "flex-1 rounded-full bg-accent py-2.5 font-label text-sm font-bold text-white transition-colors hover:bg-accent-deep";
  const fieldFocusClass = isNavy
    ? "focus:border-primary focus:ring-2 focus:ring-primary/15"
    : "focus:border-accent focus:ring-2 focus:ring-accent/20";
  const fieldClass = `mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm ${fieldFocusClass}`;
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError("Please enter a valid email.");
      return;
    }
    if (!trimmedCompany) {
      setError("Please enter your organization.");
      return;
    }

    const subject = encodeURIComponent(
      `Demo call request — ${trimmedCompany}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nOrganization: ${trimmedCompany}\nPreferred date: ${date || "Flexible"}\n\nTopics:\n${trimmedNotes || "General product & partnership overview"}`
    );
    window.location.href = `mailto:${DEMO_BOOKING_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCompany("");
    setDate("");
    setNotes("");
    setError(null);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-navy/50 backdrop-blur-sm"
            aria-label={demoCopy.closeLabel}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="relative z-10 max-h-[min(90vh,40rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-white shadow-2xl"
          >
            <div className={headerClass}>
              <h2
                id="demo-modal-title"
                className="font-display text-2xl uppercase tracking-wide text-white"
              >
                {demoCopy.modalTitle}
              </h2>
              <p className="mt-1 text-sm text-white/90">{demoCopy.modalSubtitle}</p>
            </div>

            <div className="px-6 py-5">
              {submitted ? (
                <div className="rounded-xl border border-success/30 bg-success/5 px-4 py-5">
                  <p className="font-display text-lg uppercase text-primary">
                    {demoCopy.successTitle}
                  </p>
                  <p className="mt-2 text-sm text-secondary">{demoCopy.successBody}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        reset();
                        onClose();
                      }}
                      className="rounded-full bg-primary px-5 py-2 font-label text-xs font-bold uppercase text-white"
                    >
                      Done
                    </button>
                    <button
                      type="button"
                      onClick={reset}
                      className={`font-label text-xs font-bold uppercase tracking-wide ${
                        isNavy ? "text-primary" : "text-accent-deep"
                      }`}
                    >
                      Book another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor={demoFormFields.name.id}
                      className="font-label text-xs font-bold uppercase tracking-[0.12em] text-black"
                    >
                      {demoFormFields.name.label}
                    </label>
                    <input
                      id={demoFormFields.name.id}
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={demoFormFields.name.placeholder}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={demoFormFields.email.id}
                      className="font-label text-xs font-bold uppercase tracking-[0.12em] text-black"
                    >
                      {demoFormFields.email.label}
                    </label>
                    <input
                      id={demoFormFields.email.id}
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={demoFormFields.email.placeholder}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={demoFormFields.company.id}
                      className="font-label text-xs font-bold uppercase tracking-[0.12em] text-black"
                    >
                      {demoFormFields.company.label}
                    </label>
                    <input
                      id={demoFormFields.company.id}
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={demoFormFields.company.placeholder}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={demoFormFields.date.id}
                      className="font-label text-xs font-bold uppercase tracking-[0.12em] text-black"
                    >
                      {demoFormFields.date.label}
                    </label>
                    <input
                      id={demoFormFields.date.id}
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={demoFormFields.notes.id}
                      className="font-label text-xs font-bold uppercase tracking-[0.12em] text-black"
                    >
                      {demoFormFields.notes.label}
                    </label>
                    <textarea
                      id={demoFormFields.notes.id}
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={demoFormFields.notes.placeholder}
                      className={`${fieldClass} resize-none`}
                    />
                  </div>
                  {error && (
                    <p
                      className={`text-sm ${isNavy ? "text-primary" : "text-accent-deep"}`}
                      role="alert"
                    >
                      {error}
                    </p>
                  )}
                  <div className="flex gap-3 pt-1">
                    <button type="submit" className={submitClass}>
                      {demoCopy.submitLabel}
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-full border border-border px-5 py-2.5 font-label text-sm font-bold text-primary hover:border-primary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
