"use client";

import { useEffect } from "react";
import { scrollToSection } from "@/lib/scroll-to-section";

/** Scrolls to `location.hash` after navigation (e.g. /#contact from another page). */
export function HashScrollOnLoad() {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;

    const run = () => scrollToSection(hash);
    run();
    const t = window.setTimeout(run, 150);
    const t2 = window.setTimeout(run, 500);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t2);
    };
  }, []);

  return null;
}
