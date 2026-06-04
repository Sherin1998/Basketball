import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGSAP } from "@/lib/gsap";

registerGSAP();

const SCROLL_TRIGGER_ID = "hero-gallery-pin";
const FLOAT_PROGRESS_START = 0.78;

export type GalleryLayout = {
  slotRects: DOMRect[];
  panelRect: DOMRect;
};

export function measureGalleryLayout(
  panel: HTMLElement,
  slots: HTMLElement[]
): GalleryLayout | null {
  const panelRect = panel.getBoundingClientRect();
  const slotRects = slots.map((s) => s.getBoundingClientRect());
  if (slotRects.some((r) => r.width < 2)) return null;
  return { slotRects, panelRect };
}

export function slotToPanelCoords(
  slotRect: DOMRect,
  panelRect: DOMRect
): { left: number; top: number; width: number; height: number } {
  return {
    left: slotRect.left - panelRect.left,
    top: slotRect.top - panelRect.top,
    width: slotRect.width,
    height: slotRect.height,
  };
}

function applyHeroSlot(
  heroItem: HTMLElement,
  panel: HTMLElement,
  slots: HTMLElement[]
) {
  const m = measureGalleryLayout(panel, slots);
  if (!m) return;
  const target = slotToPanelCoords(m.slotRects[0], m.panelRect);
  gsap.set(heroItem, {
    position: "absolute",
    ...target,
    borderRadius: "0.5rem",
    zIndex: 30,
    filter: "blur(0px)",
  });
}

function applyHeroFullscreen(heroItem: HTMLElement) {
  gsap.set(heroItem, {
    position: "absolute",
    left: 0,
    top: 0,
    width: "100%",
    height: "100%",
    borderRadius: 0,
    zIndex: 30,
    filter: "blur(0px)",
  });
}

function restoreHeroFromScroll(
  heroItem: HTMLElement,
  panel: HTMLElement,
  slots: HTMLElement[]
) {
  const st = ScrollTrigger.getById(SCROLL_TRIGGER_ID);
  const progress = st?.progress ?? 1;
  if (progress < 0.08) {
    applyHeroFullscreen(heroItem);
  } else {
    applyHeroSlot(heroItem, panel, slots);
  }
}

const floatTweens = new WeakMap<HTMLElement, gsap.core.Tween[]>();

function stopSlotFloat(slots: HTMLElement[], root: HTMLElement) {
  const existing = floatTweens.get(root);
  if (existing) {
    existing.forEach((t) => t.kill());
    floatTweens.delete(root);
  }
  slots.forEach((slot) => {
    const inner = slot.querySelector<HTMLElement>("[data-gallery-slot-inner]");
    gsap.to(inner ?? slot, {
      y: 0,
      x: 0,
      rotation: 0,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  });
}

function startSlotFloat(slots: HTMLElement[], root: HTMLElement) {
  stopSlotFloat(slots, root);
  const tweens: gsap.core.Tween[] = [];

  slots.forEach((slot, i) => {
    const inner = slot.querySelector<HTMLElement>("[data-gallery-slot-inner]");
    const target = inner ?? slot;
    const yAmp = i % 2 === 0 ? -12 : -8;
    const xAmp = i % 2 === 0 ? 4 : -4;
    const rot = i % 2 === 0 ? 0.7 : -0.7;

    tweens.push(
      gsap.to(target, {
        y: yAmp,
        x: xAmp,
        rotation: rot,
        duration: 2.6 + i * 0.35,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: i * 0.22,
      })
    );
  });

  floatTweens.set(root, tweens);
}

export function buildGalleryScrollTimeline(
  root: HTMLElement,
  reducedMotion: boolean
): (() => void) | null {
  const pinSpacer = root.querySelector<HTMLElement>("[data-gallery-spacer]");
  const pinPanel = root.querySelector<HTMLElement>("[data-gallery-panel]");
  const heroItem = root.querySelector<HTMLElement>('[data-flip-item="0"]');
  const gridItems = Array.from(
    root.querySelectorAll<HTMLElement>(
      '[data-flip-item]:not([data-flip-item="0"])'
    )
  );
  const slotFills = Array.from(
    root.querySelectorAll<HTMLElement>('[data-slot-index="0"]')
  );
  const slots = Array.from(
    root.querySelectorAll<HTMLElement>("[data-gallery-slot]")
  );
  const letters = Array.from(
    root.querySelectorAll<HTMLElement>("[data-gallery-letter]")
  );
  const desc = root.querySelector<HTMLElement>("[data-gallery-desc]");
  const descWords = Array.from(
    root.querySelectorAll<HTMLElement>("[data-gallery-desc-word]")
  );
  const gridUi = root.querySelector<HTMLElement>("[data-gallery-ui]");
  const heading = root.querySelector<HTMLElement>("[data-gallery-heading]");
  const subheading = root.querySelector<HTMLElement>("[data-gallery-subheading]");
  const eyebrow = root.querySelector<HTMLElement>("[data-gallery-eyebrow]");
  const vfx = root.querySelector<HTMLElement>("[data-gallery-vfx]");
  const bridge = root.querySelector<HTMLElement>("[data-gallery-bridge]");

  if (
    !pinSpacer ||
    !pinPanel ||
    !heroItem ||
    gridItems.length !== 3 ||
    slots.length !== 4 ||
    !desc ||
    !gridUi ||
    !heading ||
    !subheading
  ) {
    return null;
  }

  applyHeroFullscreen(heroItem);

  if (reducedMotion) {
    applyHeroSlot(heroItem, pinPanel, slots);
    gsap.set(slotFills, { opacity: 1 });
    gsap.set(gridItems, { opacity: 1, y: 0, scale: 1 });
    gsap.set(gridUi, { opacity: 1 });
    gsap.set(heading, { opacity: 1, y: 0 });
    gsap.set(subheading, { opacity: 1, y: 0 });
    if (eyebrow) gsap.set(eyebrow, { opacity: 1, y: 0 });
    gsap.set(letters, { opacity: 1, y: 0 });
    if (desc) gsap.set(desc, { opacity: 1 });
    gsap.set(descWords, { opacity: 1, y: 0, rotateX: 0, clearProps: "transform" });
    if (vfx) gsap.set(vfx, { opacity: 1 });
    if (bridge) gsap.set(bridge, { opacity: 0 });
    return null;
  }

  gsap.set(pinPanel, { scale: 1, opacity: 1 });
  gsap.set(heroItem, { filter: "blur(0px)", opacity: 1, force3D: true });
  gsap.set(gridItems, { opacity: 0, y: 56, scale: 0.92 });
  gsap.set(slotFills, { opacity: 0 });
  gsap.set(gridUi, { opacity: 0 });
  gsap.set(heading, { opacity: 0, y: 32 });
  gsap.set(subheading, { opacity: 0, y: 24 });
  if (eyebrow) gsap.set(eyebrow, { opacity: 0, y: 18 });
  gsap.set(letters, { opacity: 0, y: 28, visibility: "visible" });
  if (desc) gsap.set(desc, { opacity: 1 });
  gsap.set(descWords, {
    opacity: 0,
    y: 14,
    rotateX: 10,
    transformOrigin: "50% 100%",
    force3D: true,
  });
  if (vfx) gsap.set(vfx, { opacity: 0.2 });
  if (bridge) gsap.set(bridge, { opacity: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      id: SCROLL_TRIGGER_ID,
      trigger: pinSpacer,
      start: "top top",
      end: "bottom bottom",
      pin: pinPanel,
      pinSpacing: true,
      scrub: 1.35,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        if (self.progress >= FLOAT_PROGRESS_START) {
          startSlotFloat(slots, root);
        } else {
          stopSlotFloat(slots, root);
        }
      },
      onLeave: () => startSlotFloat(slots, root),
      onEnterBack: () => stopSlotFloat(slots, root),
    },
  });

  const addHeroTween = () => {
    const m = measureGalleryLayout(pinPanel, slots);
    if (!m) return;
    const target = slotToPanelCoords(m.slotRects[0], m.panelRect);
    const slotFill = slotFills[0];

    tl.to(
      heroItem,
      {
        left: target.left,
        top: target.top,
        width: target.width,
        height: target.height,
        borderRadius: "0.5rem",
        filter: "blur(0px)",
        ease: "power2.inOut",
        duration: 1.05,
      },
      0
    );

    if (slotFill) {
      tl.to(
        slotFill,
        { opacity: 1, duration: 0.35, ease: "power2.out" },
        0.78
      );
    }
  };

  addHeroTween();

  if (bridge) {
    tl.fromTo(
      bridge,
      { opacity: 0 },
      { opacity: 0.55, duration: 0.25, ease: "power1.out" },
      0
    ).to(bridge, { opacity: 0, duration: 0.45, ease: "power2.inOut" }, 0.22);
  }

  if (vfx) {
    tl.to(vfx, { opacity: 1, duration: 0.65, ease: "sine.out" }, 0.48);
  }

  tl.to(
    gridItems,
    {
      opacity: 1,
      y: 0,
      scale: 1,
      stagger: 0.1,
      ease: "power3.out",
      duration: 0.5,
    },
    0.58
  )
    .to(gridUi, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.64)
    .to(eyebrow, { opacity: 1, y: 0, ease: "power3.out", duration: 0.38 }, 0.6)
    .to(heading, { opacity: 1, y: 0, ease: "power3.out", duration: 0.45 }, 0.64)
    .to(subheading, { opacity: 1, y: 0, ease: "power3.out", duration: 0.42 }, 0.7)
    .to(
      letters,
      {
        opacity: 1,
        y: 0,
        stagger: 0.07,
        ease: "power3.out",
        duration: 0.42,
        clearProps: "transform",
      },
      0.76
    )
    .to(
      descWords,
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        stagger: { each: 0.028, from: "start" },
        ease: "power3.out",
        duration: 0.62,
        clearProps: "transform",
      },
      0.86
    );

  const accentWords = descWords.filter(
    (w) => w.dataset.galleryDescAccent === "true"
  );
  if (accentWords.length > 0) {
    tl.to(
      accentWords,
      {
        color: "#EA580C",
        duration: 0.4,
        stagger: 0.08,
        ease: "power2.out",
      },
      0.95
    );
  }

  const ro = new ResizeObserver(() => ScrollTrigger.refresh());
  ro.observe(pinSpacer);

  return () => {
    ro.disconnect();
    stopSlotFloat(slots, root);
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}

type FlipRestore = {
  parent: HTMLElement;
  nextSibling: ChildNode | null;
};

const restoreMap = new WeakMap<HTMLElement, FlipRestore>();

export function expandGalleryItem(
  item: HTMLElement,
  root: HTMLElement
): void {
  const expandLayer = root.querySelector<HTMLElement>("[data-gallery-expand]");
  const headlineEl = root.querySelector<HTMLElement>("[data-gallery-headline]");
  if (!expandLayer || !headlineEl) return;

  const headline = item.dataset.headline ?? "";
  const state = Flip.getState(root.querySelectorAll("[data-flip-item]"));

  restoreMap.set(item, {
    parent: item.parentElement!,
    nextSibling: item.nextSibling,
  });

  expandLayer.appendChild(item);
  expandLayer.classList.remove("pointer-events-none", "opacity-0");
  expandLayer.setAttribute("aria-hidden", "false");

  gsap.set(item, {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    margin: 0,
    borderRadius: 0,
    zIndex: 1,
  });

  headlineEl.textContent = headline;
  gsap.set(headlineEl, { opacity: 0, y: 24 });

  Flip.from(state, {
    duration: 0.75,
    ease: "power3.inOut",
    absolute: true,
    scale: true,
    simple: true,
    onComplete: () => {
      gsap.to(headlineEl, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
      });
    },
  });

  const bg = expandLayer.querySelector("[data-gallery-expand-bg]");
  if (bg) gsap.fromTo(bg, { opacity: 0 }, { opacity: 1, duration: 0.4 });
}

export function collapseGalleryItem(
  item: HTMLElement,
  root: HTMLElement,
  onClose: () => void
): void {
  const expandLayer = root.querySelector<HTMLElement>("[data-gallery-expand]");
  const headlineEl = root.querySelector<HTMLElement>("[data-gallery-headline]");
  const pinPanel = root.querySelector<HTMLElement>("[data-gallery-panel]");
  const slots = Array.from(
    root.querySelectorAll<HTMLElement>("[data-gallery-slot]")
  );
  const restore = restoreMap.get(item);
  if (!expandLayer || !restore || !pinPanel) return;

  gsap.to(headlineEl, {
    opacity: 0,
    y: 20,
    duration: 0.28,
    ease: "power2.in",
    onComplete: () => {
      const state = Flip.getState(item);

      if (restore.nextSibling) {
        restore.parent.insertBefore(item, restore.nextSibling);
      } else {
        restore.parent.appendChild(item);
      }

      const index = item.dataset.flipItem;
      if (index === "0") {
        restoreHeroFromScroll(item, pinPanel, slots);
      } else {
        gsap.set(item, {
          clearProps: "position,inset,width,height,zIndex,margin",
          borderRadius: "0.5rem",
        });
      }

      Flip.from(state, {
        duration: 0.65,
        ease: "power3.inOut",
        absolute: true,
        scale: true,
        simple: true,
        onComplete: () => {
          expandLayer.classList.add("pointer-events-none", "opacity-0");
          expandLayer.setAttribute("aria-hidden", "true");
          onClose();
        },
      });

      const bg = expandLayer.querySelector("[data-gallery-expand-bg]");
      if (bg) gsap.to(bg, { opacity: 0, duration: 0.3 });
    },
  });
}
