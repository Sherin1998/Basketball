import { gsap } from "gsap";
import { registerGSAP } from "@/lib/gsap";
import { BALL_SRC_FALLBACK } from "@/components/BallAnimation";

registerGSAP();

/** A = left hoop, B = center floor, C = right hoop (net height) */
export type HeroArcPoints = {
  width: number;
  height: number;
  a: { x: number; y: number };
  b: { x: number; y: number };
  c: { x: number; y: number };
};

const ARC_DURATION = 3.6;
const FADE_IN_DURATION = 0.55;
const BALL_FADE_DURATION = 1.35;
const CTA_REVEAL_DELAY = 0.4;
const ARC_END_LABEL = "arcEnd";
const FLOOR_IMPACT_LABEL = "floorImpact";
const ARC_START_LABEL = "arcStart";

/** Hardwood line as a fraction above the court panel bottom (matches reference artwork). */
const COURT_FLOOR_FROM_BOTTOM = 0.22;

function measureArcPoints(
  layer: HTMLElement,
  root: HTMLElement
): HeroArcPoints | null {
  const rect = layer.getBoundingClientRect();
  if (rect.width < 100 || rect.height < 100) return null;

  const { width, height } = rect;
  const courtEl = root.querySelector<HTMLElement>("[data-court-floor-ref]");

  let floorY = height * 0.78;

  if (courtEl) {
    const courtRect = courtEl.getBoundingClientRect();
    floorY =
      courtRect.bottom -
      rect.top -
      courtRect.height * COURT_FLOOR_FROM_BOTTOM;
  }

  const hoopY = height * 0.36;

  return {
    width,
    height,
    a: { x: width * 0.14, y: hoopY },
    b: { x: width * 0.5, y: floorY },
    c: { x: width * 0.86, y: hoopY * 0.97 },
  };
}

function ensureBallVisible(
  ball: HTMLElement,
  spin: HTMLElement,
  shadow: HTMLElement
): void {
  const img = ball.querySelector<HTMLImageElement>("img[data-ball-img]");
  gsap.set(ball, { visibility: "visible", display: "block" });
  gsap.set(spin, { visibility: "visible" });
  gsap.set(shadow, { visibility: "visible" });

  if (img && !img.complete) {
    img.addEventListener(
      "load",
      () => gsap.set(ball, { visibility: "visible" }),
      { once: true }
    );
    img.addEventListener(
      "error",
      () => {
        if (!img.src.includes("basketball.png")) {
          img.src = BALL_SRC_FALLBACK;
        }
      },
      { once: true }
    );
  }
}

function resetHeadline(labels: HTMLElement[]) {
  labels.forEach((label) => {
    const chars = label.querySelectorAll<HTMLElement>("[data-char]");
    gsap.set(label, { opacity: 0, visibility: "hidden" });
    gsap.set(chars, { opacity: 0 });
  });
}

function revealLine(
  tl: gsap.core.Timeline,
  lineEl: HTMLElement,
  position: string | number
) {
  const chars = lineEl.querySelectorAll<HTMLElement>("[data-char]");
  tl.set(lineEl, { opacity: 1, visibility: "visible" }, position);
  tl.set(chars, { opacity: 0 }, position);
  tl.to(
    chars,
    { opacity: 1, duration: 0.045, stagger: 0.06, ease: "none" },
    position
  );
}

/** Gentle fade-in at the left hoop (single play). */
function addSeamlessFadeIn(
  tl: gsap.core.Timeline,
  ball: HTMLElement,
  spin: HTMLElement,
  shadow: HTMLElement
) {
  tl.fromTo(
    ball,
    { opacity: 0, scale: 0.88 },
    {
      opacity: 1,
      scale: 1,
      duration: FADE_IN_DURATION,
      ease: "power2.out",
      force3D: true,
    },
    ARC_START_LABEL
  )
    .fromTo(
      spin,
      { opacity: 0 },
      { opacity: 1, duration: FADE_IN_DURATION * 0.9, ease: "power2.out" },
      ARC_START_LABEL
    )
    .fromTo(
      shadow,
      { opacity: 0 },
      { opacity: 0.2, duration: FADE_IN_DURATION * 0.9, ease: "power2.out" },
      ARC_START_LABEL
    );
}

/** ENGINEERED / FOR / CHAMPIONS — all lines start on `floorImpact` */
function revealHeadlineAtImpact(
  tl: gsap.core.Timeline,
  labels: HTMLElement[],
  impactLabel: string
) {
  labels.forEach((lineEl) => revealLine(tl, lineEl, impactLabel));
}

function resetHeroActions(actions: HTMLElement) {
  gsap.set(actions, {
    opacity: 0,
    y: 20,
    visibility: "hidden",
    pointerEvents: "none",
  });
}

function revealHeroActions(
  tl: gsap.core.Timeline,
  actions: HTMLElement,
  position: string | number
) {
  tl.set(
    actions,
    { visibility: "visible", pointerEvents: "auto" },
    position
  );
  tl.fromTo(
    actions,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
    position
  );
}

/** Fade ball out at the right hoop; hide layer when done */
function addBallFadeOut(
  tl: gsap.core.Timeline,
  ball: HTMLElement,
  spin: HTMLElement,
  shadow: HTMLElement,
  layer: HTMLElement,
  position: string | number
) {
  const hideAt = `${position}+=${BALL_FADE_DURATION}`;

  tl.to(
    ball,
    { opacity: 0, duration: BALL_FADE_DURATION, ease: "sine.inOut" },
    position
  )
    .to(
      shadow,
      {
        opacity: 0,
        duration: BALL_FADE_DURATION * 0.9,
        ease: "sine.inOut",
      },
      position
    )
    .to(
      spin,
      {
        opacity: 0,
        duration: BALL_FADE_DURATION * 0.85,
        ease: "sine.inOut",
      },
      position
    )
    .set(ball, { visibility: "hidden" }, hideAt)
    .set(shadow, { visibility: "hidden" }, hideAt)
    .set(spin, { visibility: "hidden" }, hideAt)
    .set(layer, { visibility: "hidden", pointerEvents: "none" }, hideAt);
}

/**
 * Single parabolic pass: A (left hoop) → B (center floor) → C (right hoop).
 * X: A→C linear. Y: A→B fall (50%), B→C rise (50%). Text at `floorImpact`.
 */
function addParabolicArc(
  tl: gsap.core.Timeline,
  targets: {
    ball: HTMLElement;
    spin: HTMLElement;
    shadow: HTMLElement;
    layer: HTMLElement;
  },
  points: HeroArcPoints,
  duration: number,
  headlineLines: HTMLElement[],
  heroActions: HTMLElement | null
) {
  const { ball, spin, shadow, layer } = targets;
  const { a, b, c } = points;
  const half = duration / 2;

  tl.addLabel(ARC_START_LABEL);

  tl.set(
    ball,
    { x: a.x, y: a.y, scaleX: 1, scaleY: 1, scale: 1, opacity: 0 },
    ARC_START_LABEL
  );
  tl.set(
    shadow,
    {
      x: a.x,
      y: a.y + 12,
      scaleX: 0.85,
      scaleY: 0.4,
      opacity: 0,
    },
    ARC_START_LABEL
  );
  tl.set(spin, { opacity: 0 }, ARC_START_LABEL);

  addSeamlessFadeIn(tl, ball, spin, shadow);

  tl.to(
    ball,
    { x: c.x, duration, ease: "none", force3D: true },
    ARC_START_LABEL
  )
    .to(
      shadow,
      { x: c.x, duration, ease: "none", force3D: true },
      ARC_START_LABEL
    )
    .to(
      spin,
      {
        rotation: "+=360",
        duration,
        ease: "none",
        transformOrigin: "50% 50%",
        force3D: true,
      },
      ARC_START_LABEL
    );

  tl.to(
    ball,
    { y: b.y, duration: half, ease: "power2.in", force3D: true },
    ARC_START_LABEL
  ).to(
    shadow,
    {
      y: b.y + 10,
      scaleX: 1.12,
      scaleY: 0.48,
      opacity: 0.28,
      duration: half,
      ease: "power2.in",
    },
    ARC_START_LABEL
  );

  tl.addLabel(FLOOR_IMPACT_LABEL, `${ARC_START_LABEL}+=${half}`);
  revealHeadlineAtImpact(tl, headlineLines, FLOOR_IMPACT_LABEL);

  tl.to(
    ball,
    {
      scaleX: 1.1,
      scaleY: 0.9,
      duration: 0.12,
      ease: "power2.out",
    },
    FLOOR_IMPACT_LABEL
  ).to(ball, { scaleX: 1, scaleY: 1, duration: 0.18, ease: "power2.inOut" }, ">");

  tl.to(
    ball,
    { y: c.y, duration: half, ease: "power2.out", force3D: true },
    FLOOR_IMPACT_LABEL
  ).to(
    shadow,
    {
      y: c.y + 12,
      scaleX: 0.85,
      scaleY: 0.4,
      opacity: 0.2,
      duration: half,
      ease: "power2.out",
    },
    FLOOR_IMPACT_LABEL
  );

  tl.addLabel(ARC_END_LABEL, ">");

  addBallFadeOut(tl, ball, spin, shadow, layer, ARC_END_LABEL);

  if (heroActions) {
    revealHeroActions(
      tl,
      heroActions,
      `${ARC_END_LABEL}+=${CTA_REVEAL_DELAY}`
    );
  }
}

export function buildHeroTimeline(root: HTMLElement): gsap.core.Timeline | null {
  const layer = root.querySelector<HTMLElement>("[data-ball-layer]");
  const ball = layer?.querySelector<HTMLElement>("[data-ball]");
  const spin = ball?.querySelector<HTMLElement>("[data-ball-spin]");
  const shadow = layer?.querySelector<HTMLElement>("[data-ball-shadow]");
  const labels = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-line]"));
  const heroActions = root.querySelector<HTMLElement>("[data-hero-actions]");

  if (!layer || !ball || !spin || !shadow || labels.length < 3) {
    return null;
  }

  const points = measureArcPoints(layer, root);
  if (!points) return null;

  gsap.killTweensOf([ball, spin, shadow, ...labels]);

  ensureBallVisible(ball, spin, shadow);
  gsap.set(layer, { visibility: "visible", pointerEvents: "none" });
  resetHeadline(labels);
  if (heroActions) resetHeroActions(heroActions);

  gsap.set(ball, {
    position: "absolute",
    left: 0,
    top: 0,
    x: points.a.x,
    y: points.a.y,
    xPercent: -50,
    yPercent: -50,
    scaleX: 1,
    scaleY: 1,
    transformOrigin: "50% 50%",
    opacity: 0,
    visibility: "visible",
    force3D: true,
  });

  gsap.set(spin, {
    rotation: 0,
    opacity: 0,
    transformOrigin: "50% 50%",
    force3D: true,
  });

  gsap.set(shadow, {
    position: "absolute",
    left: 0,
    top: 0,
    x: points.a.x,
    y: points.a.y + 12,
    xPercent: -50,
    yPercent: 0,
    scaleX: 0.85,
    scaleY: 0.4,
    opacity: 0,
    transformOrigin: "50% 100%",
  });

  const tl = gsap.timeline({
    repeat: 0,
    delay: 0.35,
    smoothChildTiming: true,
    onComplete: () => {
      gsap.set(ball, { opacity: 0, visibility: "hidden" });
      gsap.set(shadow, { opacity: 0, visibility: "hidden" });
      gsap.set(spin, { opacity: 0, visibility: "hidden" });
      gsap.set(layer, { visibility: "hidden", pointerEvents: "none" });
      labels.forEach((label) => {
        const chars = label.querySelectorAll<HTMLElement>("[data-char]");
        gsap.set(label, { opacity: 1, visibility: "visible" });
        gsap.set(chars, { opacity: 1 });
      });
      if (heroActions) {
        gsap.set(heroActions, {
          opacity: 1,
          y: 0,
          visibility: "visible",
          pointerEvents: "auto",
        });
      }
    },
  });

  addParabolicArc(
    tl,
    { ball, spin, shadow, layer },
    points,
    ARC_DURATION,
    labels,
    heroActions
  );

  const cleanup = () => {
    tl.kill();
    gsap.killTweensOf([ball, spin, shadow, ...labels]);
  };

  (tl as gsap.core.Timeline & { cleanup?: () => void }).cleanup = cleanup;

  return tl;
}
