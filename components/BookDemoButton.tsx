"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { demoCopy } from "@/lib/demo-data";
import { BookDemoModal } from "@/components/BookDemoModal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type BookDemoButtonProps = {
  className?: string;
  label?: string;
  onNavigate?: () => void;
  variant?: "button" | "link";
  /** Navy pill — matches testimonials / primary CTAs */
  appearance?: "accent" | "navy";
  showArrow?: boolean;
};

export function BookDemoButton({
  className = "",
  label,
  onNavigate,
  variant = "button",
  appearance = "accent",
  showArrow = false,
}: BookDemoButtonProps) {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  const isLink = variant === "link";
  const text = label ?? demoCopy.buttonLabel;

  const buttonClass =
    appearance === "navy"
      ? `group relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-3 font-label text-sm font-bold text-white shadow-[0_12px_32px_-10px_rgba(15,23,42,0.45)] transition-[background-color,box-shadow,transform] duration-300 hover:bg-navy-footer hover:shadow-[0_16px_40px_-10px_rgba(11,18,32,0.5)] active:scale-[0.98] ${className}`
      : `group relative inline-flex min-h-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent px-5 py-2.5 font-label text-sm font-bold text-white shadow-[0_6px_20px_-6px_rgba(249,115,22,0.55)] transition-[background-color,box-shadow,transform] duration-300 hover:bg-accent-deep hover:shadow-[0_10px_28px_-8px_rgba(249,115,22,0.65)] ${className}`;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          onNavigate?.();
          setOpen(true);
        }}
        className={
          isLink
            ? `text-left text-sm text-white/75 transition-colors hover:text-accent ${className}`
            : buttonClass
        }
      >
        {!isLink && appearance === "accent" && (
          <motion.span
            className="pointer-events-none absolute inset-0 bg-white/15"
            initial={{ x: "-100%" }}
            whileHover={reducedMotion ? undefined : { x: "100%" }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            aria-hidden
          />
        )}
        {!isLink && appearance === "navy" && (
          <motion.span
            className="pointer-events-none absolute inset-0 bg-white/10"
            initial={{ x: "-100%" }}
            whileHover={reducedMotion ? undefined : { x: "100%" }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            aria-hidden
          />
        )}
        <span className={isLink ? "" : "relative"}>{text}</span>
        {showArrow && !isLink && (
          <span
            className="relative inline-block transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden
          >
            →
          </span>
        )}
      </button>
      <BookDemoModal
        open={open}
        onClose={() => setOpen(false)}
        appearance={appearance}
      />
    </>
  );
}
