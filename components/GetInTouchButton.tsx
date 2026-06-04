"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { goToHomeSection, scrollToSection } from "@/lib/scroll-to-section";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type GetInTouchButtonProps = {
  className?: string;
  onNavigate?: () => void;
  variant?: "button" | "link";
};

export function GetInTouchButton({
  className = "",
  onNavigate,
  variant = "button",
}: GetInTouchButtonProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate?.();

    if (pathname === "/") {
      scrollToSection("#contact");
      const contact = document.getElementById("contact");
      contact?.focus({ preventScroll: true });
    } else {
      goToHomeSection("#contact");
    }
  };

  const isLink = variant === "link";

  if (isLink) {
    return (
      <Link
        href="/#contact"
        onClick={handleClick}
        className={`text-sm text-white/75 transition-colors hover:text-accent ${className}`}
      >
        Get in touch
      </Link>
    );
  }

  return (
    <Link
      href="/#contact"
      onClick={handleClick}
      className={`group relative inline-flex min-h-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary px-6 py-2.5 font-label text-sm font-bold text-white transition-[background-color,box-shadow,transform] duration-300 hover:bg-navy-footer hover:shadow-[0_8px_24px_-8px_rgba(15,23,42,0.45)] ${className}`}
    >
      <motion.span
        className="pointer-events-none absolute inset-0 bg-white/10"
        initial={{ x: "-100%" }}
        whileHover={reducedMotion ? undefined : { x: "100%" }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
        aria-hidden
      />
      <span className="relative">Get in touch</span>
    </Link>
  );
}
