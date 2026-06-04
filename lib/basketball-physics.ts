/**
 * Parabolic basketball trajectory math.
 *
 * Each court-to-court segment uses a symmetric quadratic arc:
 *   y(u) = yFloor - apexHeight * 4 * u * (1 - u)
 * where u ∈ [0, 1] is time remapped through gravity easing so the ball
 * decelerates rising and accelerates falling (min speed at apex, max at impact).
 *
 * Horizontal position uses constant velocity (linear in real time):
 *   x(t) = x0 + (x1 - x0) * t
 */

export interface Point2D {
  x: number;
  y: number;
}

export interface CourtCalibration {
  /** Pixel bounds of the hero stage */
  width: number;
  height: number;
  /** Floor Y in pixels (ball center at impact) */
  floorY: number;
  /** Bounce X positions in pixels */
  leftX: number;
  centerX: number;
  rightX: number;
  /** Peak height above floor in pixels (symmetric parabola) */
  apexHeight: number;
  /** Rendered ball diameter in pixels */
  ballSize: number;
}

export interface TrajectorySegment {
  id: "left-to-center" | "center-to-right" | "right-to-left";
  x0: number;
  x1: number;
  /** Milliseconds for this arc */
  durationMs: number;
  /** Word index revealed near apex (0 | 1 | 2) */
  wordIndex: number;
}

export interface MotionSample {
  x: number;
  y: number;
  /** Normalized arc parameter after gravity ease [0, 1] */
  u: number;
  /** Raw linear time [0, 1] */
  t: number;
  /** Horizontal velocity px/s (for rotation) */
  vx: number;
  /** Vertical velocity px/s (approximate derivative) */
  vy: number;
  /** 0 at apex, 1 at floor — drives shadow */
  groundProximity: number;
  segment: TrajectorySegment;
  wordIndex: number;
  /** True on first frames after floor contact */
  atImpact: boolean;
}

/** Gravity-biased time: slow at apex, fast at ground (symmetric about u=0.5). */
export function gravityEase(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped < 0.5) {
    const p = clamped * 2;
    return 0.5 * (1 - (1 - p) * (1 - p));
  }
  const p = (clamped - 0.5) * 2;
  return 0.5 + 0.5 * p * p;
}

/** Derivative of gravityEase — used for vertical speed estimate. */
export function gravityEaseDerivative(t: number): number {
  const eps = 0.0001;
  return (gravityEase(t + eps) - gravityEase(Math.max(0, t - eps))) / (2 * eps);
}

/**
 * Symmetric parabola: peak at u=0.5, height = apexHeight above floor.
 * y(u) = yFloor - apexHeight * 4 * u * (1 - u)
 */
export function parabolicHeight(u: number, floorY: number, apexHeight: number): number {
  return floorY - apexHeight * 4 * u * (1 - u);
}

/** dy/du for rotation and shadow velocity cues */
export function parabolicHeightDerivative(
  u: number,
  apexHeight: number
): number {
  return -apexHeight * 4 * (1 - 2 * u);
}

export function buildSegments(cal: CourtCalibration): TrajectorySegment[] {
  const { leftX, centerX, rightX } = cal;
  const dist = (a: number, b: number) => Math.abs(b - a);
  /** Slower, premium pacing (ms) */
  const base = 1650;
  const scale = (d: number) =>
    Math.max(1400, base * (d / (cal.width * 0.36)));

  return [
    {
      id: "left-to-center",
      x0: leftX,
      x1: centerX,
      durationMs: scale(dist(leftX, centerX)),
      wordIndex: 0,
    },
    {
      id: "center-to-right",
      x0: centerX,
      x1: rightX,
      durationMs: scale(dist(centerX, rightX)),
      wordIndex: 1,
    },
    {
      id: "right-to-left",
      x0: rightX,
      x1: leftX,
      durationMs: scale(dist(rightX, leftX)),
      wordIndex: 2,
    },
  ];
}

export function calibrateCourt(
  width: number,
  height: number,
  floorRatio = 0.72
): CourtCalibration {
  return {
    width,
    height,
    floorY: height * floorRatio,
    leftX: width * 0.14,
    centerX: width * 0.5,
    rightX: width * 0.86,
    apexHeight: height * 0.075,
    ballSize: Math.min(88, Math.max(56, width * 0.055)),
  };
}

/**
 * Sample position along one segment at linear time t ∈ [0, 1].
 */
export function sampleSegment(
  segment: TrajectorySegment,
  t: number,
  cal: CourtCalibration,
  atImpact = false
): MotionSample {
  const clamped = Math.max(0, Math.min(1, t));
  const u = clamped;
  const x = segment.x0 + (segment.x1 - segment.x0) * clamped;
  const y = parabolicHeight(u, cal.floorY, cal.apexHeight);
  const du = gravityEaseDerivative(clamped);
  const dydu = parabolicHeightDerivative(u, cal.apexHeight);
  const dt = segment.durationMs / 1000;
  const vx = (segment.x1 - segment.x0) / dt;
  const vy = (dydu * du) / dt;
  const groundProximity = 1 - (y - (cal.floorY - cal.apexHeight)) / cal.apexHeight;

  return {
    x,
    y,
    u,
    t: clamped,
    vx,
    vy,
    groundProximity: Math.max(0, Math.min(1, groundProximity)),
    segment,
    wordIndex: segment.wordIndex,
    atImpact,
  };
}

/** Squash on impact — 80–120ms envelope */
export function impactSquash(progress: number): { scaleX: number; scaleY: number } {
  if (progress <= 0) return { scaleX: 1, scaleY: 1 };
  if (progress >= 1) return { scaleX: 1, scaleY: 1 };
  const peak = Math.sin(progress * Math.PI);
  return {
    scaleX: 1 + 0.08 * peak,
    scaleY: 1 - 0.08 * peak,
  };
}

/** Shadow scales with height — small at apex, wide at floor */
export function shadowFromProximity(proximity: number): {
  scaleX: number;
  scaleY: number;
  opacity: number;
} {
  return {
    scaleX: 0.42 + proximity * 0.85,
    scaleY: 0.28 + proximity * 0.35,
    opacity: 0.07 + proximity * 0.26,
  };
}

/**
 * Typewriter on ground contact + lift-off (first ~22% of segment).
 * Fires when ball hits floor and begins rising — not at apex.
 */
export function typewriterProgressFromBounce(
  t: number,
  groundProximity: number
): number {
  if (t < 0.03) return 0;
  if (groundProximity < 0.72) return 1;
  return Math.min(1, (t - 0.03) / 0.2);
}
