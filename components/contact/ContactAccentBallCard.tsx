"use client";

import { useState } from "react";
import { contactSupportVisual } from "@/lib/contact-data";
import { gradients } from "@/lib/design-system";

export function ContactAccentBallCard() {
  const [ballSrc, setBallSrc] = useState<string>(contactSupportVisual.src);

  return (
    <div className="relative flex min-h-[12rem] flex-1 overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-white via-surface to-white md:min-h-[14rem] md:rounded-3xl">
      <div
        className="pointer-events-none absolute -right-10 top-8 h-40 w-40 rounded-full opacity-80 blur-2xl"
        style={{ background: gradients.heroBallGlow }}
        aria-hidden
      />

      <div className="relative flex w-full flex-col justify-end p-6 md:p-8">
        <p className="relative z-10 font-label text-[0.65rem] font-bold uppercase tracking-[0.2em] text-accent-deep">
          Built for every possession
        </p>
        <p className="relative z-10 mt-2 max-w-[14rem] text-sm leading-relaxed text-secondary">
          Premium grip and true bounce—engineered for programs that never compromise.
        </p>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center"
          aria-hidden
        >
          <div
            className="relative h-[min(11rem,72%)] w-[min(100%,14rem)] md:h-[min(13rem,78%)] md:w-[16rem]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to top, black 22%, rgba(0,0,0,0.5) 48%, transparent 90%)",
              maskImage:
                "linear-gradient(to top, black 22%, rgba(0,0,0,0.5) 48%, transparent 90%)",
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-surface via-white/90 to-transparent"
          aria-hidden
        />
      </div>
    </div>
  );
}
