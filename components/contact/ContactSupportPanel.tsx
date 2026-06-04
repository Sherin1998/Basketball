"use client";

import { useState } from "react";
import {
  contactSectionCopy,
  contactSupportVisual,
  customerSupport,
} from "@/lib/contact-data";

type ContactSupportPanelProps = {
  className?: string;
};

export function ContactSupportPanel({ className = "" }: ContactSupportPanelProps) {
  const [ballSrc, setBallSrc] = useState<string>(contactSupportVisual.src);

  return (
    <aside
      className={`relative flex min-h-[18rem] flex-col overflow-hidden rounded-2xl border border-primary/10 bg-primary md:min-h-[20rem] md:rounded-3xl ${className}`}
    >
      <div className="relative z-20 shrink-0 p-6 md:p-7">
        <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent">
          {contactSectionCopy.supportHeading}
        </p>
        <p className="mt-2 text-sm text-white/80">
          {contactSectionCopy.supportSubtext}
        </p>
        <a
          href={`tel:${customerSupport.phoneTel}`}
          className="mt-4 block font-display text-xl uppercase tracking-wide text-white transition-colors hover:text-accent md:text-2xl"
        >
          {customerSupport.phoneDisplay}
        </a>
        <a
          href={`mailto:${customerSupport.email}`}
          className="mt-3 block text-sm text-white/80 transition-colors hover:text-accent"
        >
          {customerSupport.email}
        </a>
      </div>

      <div
        className="pointer-events-none relative h-[9.5rem] shrink-0 md:h-[11rem]"
        aria-hidden
      >
        <div className="absolute inset-x-0 bottom-0 flex justify-center pb-1">
          <div
            className="relative h-[9rem] w-[14rem] md:h-[10.5rem] md:w-[16rem]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to top, black 25%, rgba(0,0,0,0.65) 50%, transparent 92%)",
              maskImage:
                "linear-gradient(to top, black 25%, rgba(0,0,0,0.65) 50%, transparent 92%)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ballSrc}
              alt=""
              className="absolute inset-0 h-full w-full object-contain object-bottom"
              draggable={false}
              onError={() => {
                setBallSrc((current) =>
                  current === contactSupportVisual.fallbackSrc
                    ? current
                    : contactSupportVisual.fallbackSrc
                );
              }}
            />
          </div>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-primary via-primary/40 to-transparent"
          aria-hidden
        />
      </div>
    </aside>
  );
}
