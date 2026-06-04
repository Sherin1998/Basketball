"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { registerGSAP } from "@/lib/gsap";

export function useGSAP(
  callback: () => void | (() => void),
  deps: React.DependencyList = []
): React.RefObject<HTMLDivElement | null> {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    const el = containerRef.current;
    if (!el) return;

    let cleanup: void | (() => void);

    const ctx = gsap.context(() => {
      cleanup = callback();
    }, el);

    return () => {
      if (typeof cleanup === "function") cleanup();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}
