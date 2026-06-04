"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { BookDemoButton } from "@/components/BookDemoButton";
import { goToHomeSection, scrollToSection } from "@/lib/scroll-to-section";

type HeroCtaProps = {
  /** Shown immediately when hero motion is reduced */
  initialVisible?: boolean;
};

export function HeroCta({ initialVisible = false }: HeroCtaProps) {
  const pathname = usePathname();

  const handleViewProducts = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (pathname === "/") {
      scrollToSection("#products");
    } else {
      goToHomeSection("#products");
    }
  };

  return (
    <div
      data-hero-actions
      className={`mt-6 flex w-full max-w-md flex-col items-stretch justify-center gap-3 px-2 sm:max-w-none sm:flex-row sm:items-center sm:gap-4 md:mt-8 ${
        initialVisible ? "opacity-100" : "opacity-0"
      }`}
      style={
        initialVisible
          ? { visibility: "visible", pointerEvents: "auto" }
          : { visibility: "hidden", pointerEvents: "none" }
      }
      aria-label="Hero actions"
    >
      <BookDemoButton className="w-full sm:w-auto sm:min-w-[11.5rem]" />
      <button
        type="button"
        onClick={handleViewProducts}
        className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full bg-primary px-6 py-2.5 font-label text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.4)] transition-[background-color,box-shadow,transform] duration-300 hover:bg-navy-footer hover:shadow-[0_10px_28px_-8px_rgba(11,18,32,0.5)] sm:w-auto sm:min-w-[11.5rem]"
      >
        View products
      </button>
    </div>
  );
}
