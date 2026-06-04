import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGSAP } from "@/lib/gsap";
import {
  aboutBallPath,
  aboutScrollMotion,
  scrollyBeats,
} from "@/lib/about-scrolly-data";
import { colors } from "@/lib/design-system";

registerGSAP();

const SCROLL_TRIGGER_ID = "about-scrolly";
const SCROLL_ROTATION_DEG = 360;
const TIMELINE_START = 0.06;
const TIMELINE_END = 0.99;
const PATH_EASE = aboutScrollMotion.pathEase;
const BOUNCE_EASE = aboutScrollMotion.bounceEase;

type Point = { x: number; y: number };

type StageMetrics = {
  width: number;
  height: number;
  ballRadius: number;
  path: {
    netDrop: Point;
    stops: Point[];
  };
};

function bounceX(
  stageWidth: number,
  textSide: "left" | "right",
  ballRadius: number
) {
  const textWidth = stageWidth * aboutBallPath.textColumnMaxVw;
  const gutter = aboutBallPath.ballGutterPx;

  if (textSide === "left") {
    return textWidth + ballRadius + gutter;
  }
  return stageWidth - textWidth - ballRadius - gutter;
}

function measureStage(
  stage: HTMLElement,
  ball: HTMLElement
): StageMetrics | null {
  const { width, height } = stage.getBoundingClientRect();
  if (width < 50 || height < 50) return null;

  const ballRect = ball.getBoundingClientRect();
  const ballRadius = Math.max(ballRect.width, ballRect.height) / 2 || 48;

  const stops = scrollyBeats.map((beat, index) => ({
    x: bounceX(width, beat.textSide, ballRadius),
    y: height * (aboutBallPath.zigYRatios[index] ?? 0.5),
  }));

  return {
    width,
    height,
    ballRadius,
    path: {
      netDrop: {
        x: width * aboutBallPath.netDropXRatio,
        y: height * aboutBallPath.netDropYRatio,
      },
      stops,
    },
  };
}

function buildScrollPhases(beatCount: number) {
  const usable = TIMELINE_END - TIMELINE_START;
  const segment = usable / beatCount;
  const moveDuration = segment * aboutScrollMotion.moveShare;
  const holdDuration = segment * aboutScrollMotion.holdShare;
  const gap = segment * aboutScrollMotion.gapShare;

  const moves: { start: number; end: number }[] = [];
  const beats: { hit: number; out: number }[] = [];
  let cursor = 0;

  for (let i = 0; i < beatCount; i++) {
    const moveStart = cursor;
    const hit = moveStart + moveDuration;
    const out = hit + holdDuration;
    moves.push({ start: moveStart, end: hit });
    beats.push({ hit, out });
    cursor = out + (i < beatCount - 1 ? gap : 0);
  }

  return { moves, beats };
}

function applyBallBase(ball: HTMLElement, spin: HTMLElement) {
  gsap.set(ball, {
    position: "absolute",
    left: 0,
    top: 0,
    xPercent: -50,
    yPercent: -50,
    force3D: true,
    opacity: 1,
    visibility: "visible",
  });
  gsap.set(spin, {
    rotation: 0,
    transformOrigin: "50% 50%",
    force3D: true,
  });
}

function placeBall(ball: HTMLElement, x: number, y: number, scale = 1) {
  gsap.set(ball, { x, y, scale });
}

function resetBeatContent(beat: HTMLElement) {
  const titleChars = beat.querySelectorAll<HTMLElement>(
    "[data-beat-title] [data-char]"
  );
  gsap.set(titleChars, { opacity: 0 });
  const body = beat.querySelectorAll<HTMLElement>("[data-beat-body]");
  if (body.length) gsap.set(body, { opacity: 0 });
}

function showAllBeatContent(beat: HTMLElement) {
  const titleChars = beat.querySelectorAll<HTMLElement>(
    "[data-beat-title] [data-char]"
  );
  gsap.set(titleChars, { opacity: 1 });
  const body = beat.querySelector<HTMLElement>("[data-beat-body]");
  if (body) gsap.set(body, { opacity: 1 });
}

function playBeatTypewriter(
  tl: gsap.core.Timeline,
  beat: HTMLElement,
  hit: number,
  end: number
) {
  const titleChars = Array.from(
    beat.querySelectorAll<HTMLElement>("[data-beat-title] [data-char]")
  );
  const body = beat.querySelector<HTMLElement>("[data-beat-body]");

  const span = Math.max(end - hit, 0.06);
  const titleEnd = hit + span * 0.4;

  tl.set(beat, { opacity: 1, y: 0, visibility: "visible" }, hit);
  resetBeatContent(beat);

  if (titleChars[0]) {
    tl.set(titleChars[0], { opacity: 1 }, hit);
  }

  revealCharsScrub(tl, titleChars.slice(1), hit + 0.008, titleEnd);

  if (body) {
    tl.set(body, { opacity: 1 }, titleEnd);
  }
}

function moveBallStraight(
  tl: gsap.core.Timeline,
  ball: HTMLElement,
  target: Point,
  start: number,
  end: number,
  scale = 1
) {
  const duration = Math.max(end - start, 0.001);
  tl.to(
    ball,
    { x: target.x, y: target.y, scale, ease: PATH_EASE, duration },
    start
  );
}

/** Fade scrolly ball so the court fall ball can take over */
function scheduleScrollyBallHandoff(
  tl: gsap.core.Timeline,
  ball: HTMLElement,
  moves: { start: number; end: number }[]
) {
  const lastMove = moves[moves.length - 1];
  if (!lastMove) return;
  const handoff = Math.min(lastMove.end + 0.03, TIMELINE_END - 0.02);

  tl.to(
    ball,
    {
      opacity: 0,
      duration: 0.06,
      ease: "power2.in",
    },
    handoff
  );
}

function scheduleBallMoves(
  tl: gsap.core.Timeline,
  ball: HTMLElement,
  netDrop: Point,
  stops: Point[],
  moves: { start: number; end: number }[]
) {
  placeBall(ball, netDrop.x, netDrop.y, 1);

  moves.forEach((move, index) => {
    const target = stops[index];
    if (!target) return;

    const scale = index % 2 === 0 ? 1.1 : 1;
    moveBallStraight(tl, ball, target, move.start, move.end, scale);

    tl.to(
      ball,
      {
        scale: scale * 1.05,
        duration: 0.02,
        ease: BOUNCE_EASE,
        yoyo: true,
        repeat: 1,
      },
      move.end
    );
  });
}

function revealCharsScrub(
  tl: gsap.core.Timeline,
  chars: HTMLElement[],
  start: number,
  end: number
) {
  if (chars.length === 0) return;
  const slot = (end - start) / chars.length;
  chars.forEach((char, index) => {
    const at = start + index * slot;
    tl.to(char, { opacity: 1, duration: slot * 0.85, ease: "none" }, at);
  });
}

function hideBeat(
  tl: gsap.core.Timeline,
  beat: HTMLElement,
  at: string | number
) {
  const titleChars = beat.querySelectorAll<HTMLElement>(
    "[data-beat-title] [data-char]"
  );
  const body = beat.querySelector<HTMLElement>("[data-beat-body]");
  tl.to(titleChars, { opacity: 0, duration: 0.04, stagger: 0.01, ease: "none" }, at);
  if (body) {
    tl.to(body, { opacity: 0, duration: 0.06, ease: "none" }, at);
  }
  tl.to(beat, { opacity: 0, y: -20, duration: 0.08, ease: "power2.in" }, `${at}+=0.04`);
}

function setStageBackground(stage: HTMLElement, color: string) {
  stage.style.backgroundColor = color;
}

function createTimeline(
  spacer: HTMLElement,
  stage: HTMLElement,
  ball: HTMLElement,
  spin: HTMLElement,
  beats: HTMLElement[]
): gsap.core.Timeline | null {
  const m = measureStage(stage, ball);
  if (!m) return null;

  applyBallBase(ball, spin);
  setStageBackground(stage, scrollyBeats[0]?.stageBackground ?? colors.background.about);

  beats.forEach((el) => {
    gsap.set(el, { opacity: 0, y: 28, visibility: "hidden" });
    resetBeatContent(el);
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      id: SCROLL_TRIGGER_ID,
      trigger: spacer,
      start: "top top",
      end: "bottom bottom",
      pin: stage,
      pinSpacing: true,
      scrub: aboutScrollMotion.scrub,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  });

  const { moves, beats: beatWindows } = buildScrollPhases(scrollyBeats.length);
  const windows = beatWindows.map((timing, index) => ({
    el: beats[index],
    hit: timing.hit,
    out: timing.out,
    bg: scrollyBeats[index]?.stageBackground,
  }));

  scheduleBallMoves(tl, ball, m.path.netDrop, m.path.stops, moves);
  scheduleScrollyBallHandoff(tl, ball, moves);

  tl.fromTo(
    spin,
    { rotation: 0 },
    {
      rotation: SCROLL_ROTATION_DEG,
      ease: "none",
      duration: 1,
      transformOrigin: "50% 50%",
    },
    0
  );

  windows.forEach(({ el, hit, out: fadeOut, bg }, index) => {
    if (!el) return;
    if (bg) {
      tl.to(
        stage,
        {
          backgroundColor: bg,
          duration: 0.08,
          ease: "power1.inOut",
        },
        hit
      );
    }
    playBeatTypewriter(tl, el, hit, fadeOut);
    if (index < windows.length - 1) {
      hideBeat(tl, el, fadeOut);
    }
  });

  return tl;
}

export function buildAboutScrollyTimeline(
  root: HTMLElement,
  reducedMotion: boolean
): (() => void) | null {
  const spacer = root.querySelector<HTMLElement>("[data-about-spacer]");
  const stage = root.querySelector<HTMLElement>("[data-about-stage]");
  const ball = root.querySelector<HTMLElement>("[data-about-ball]");
  const spin = root.querySelector<HTMLElement>("[data-about-ball-spin]");
  const beats = Array.from(
    root.querySelectorAll<HTMLElement>("[data-about-beat]")
  );

  const beatCount = scrollyBeats.length;

  if (!spacer || !stage || !ball || !spin || beats.length < beatCount) {
    return null;
  }

  const applyStaticFallback = () => {
    const m = measureStage(stage, ball);
    if (m) {
      applyBallBase(ball, spin);
      const stop = m.path.stops[m.path.stops.length - 1] ?? m.path.netDrop;
      placeBall(ball, stop.x, stop.y);
    }
    setStageBackground(
      stage,
      scrollyBeats[0]?.stageBackground ?? colors.background.about
    );
    beats.forEach((beat) => {
      gsap.set(beat, { opacity: 1, y: 0, visibility: "visible" });
      showAllBeatContent(beat);
    });
  };

  if (reducedMotion) {
    applyStaticFallback();
    return null;
  }

  let tl: gsap.core.Timeline | null = null;

  const init = () => {
    if (tl) {
      tl.scrollTrigger?.kill();
      tl.kill();
    }
    tl = createTimeline(spacer, stage, ball, spin, beats);
    if (!tl) applyStaticFallback();
    ScrollTrigger.refresh();
  };

  requestAnimationFrame(() => {
    requestAnimationFrame(init);
  });

  const ro = new ResizeObserver(() => {
    requestAnimationFrame(init);
  });
  ro.observe(spacer);

  return () => {
    ro.disconnect();
    if (tl) {
      tl.scrollTrigger?.kill();
      tl.kill();
    }
  };
}
