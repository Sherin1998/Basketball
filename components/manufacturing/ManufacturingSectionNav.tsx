"use client";

import { manufacturingSectionCopy } from "@/lib/manufacturing-data";
import { scrollManufacturingSnapTo } from "@/lib/manufacturing-snap";

const PANELS = [
  { id: "mfg-panel-intro", label: manufacturingSectionCopy.snapPanels.intro },
  { id: "mfg-panel-cards", label: manufacturingSectionCopy.snapPanels.cards },
  { id: "mfg-panel-pipeline", label: manufacturingSectionCopy.snapPanels.pipeline },
  { id: "mfg-panel-stats", label: manufacturingSectionCopy.snapPanels.stats },
] as const;

type ManufacturingSectionNavProps = {
  activeId: string;
};

export function ManufacturingSectionNav({
  activeId,
}: ManufacturingSectionNavProps) {
  return (
    <nav
      className="sticky top-16 z-40 border-b border-white/10 bg-black/95 backdrop-blur-md md:top-20"
      aria-label="Manufacturing section navigation"
    >
      <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-2 px-4 py-3 md:gap-3 md:px-8 md:py-3.5">
        {PANELS.map((panel) => {
          const active = activeId === panel.id;
          return (
            <button
              key={panel.id}
              type="button"
              onClick={() => scrollManufacturingSnapTo(panel.id)}
              aria-current={active ? "true" : undefined}
              className={`rounded-full px-4 py-2 font-label text-[0.65rem] font-bold uppercase tracking-[0.14em] transition-[background,color,box-shadow] md:px-5 md:py-2.5 md:text-[0.7rem] ${
                active
                  ? "bg-accent text-white shadow-[0_4px_20px_-6px_rgba(249,115,22,0.55)]"
                  : "text-white/55 hover:bg-white/10 hover:text-white"
              }`}
            >
              {panel.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
