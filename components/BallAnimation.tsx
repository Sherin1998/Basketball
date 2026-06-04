"use client";

/** Transparent ball used in hero animation */
export const BALL_SRC = "/images/basketball-transparent.png";
export const BALL_SRC_FALLBACK = "/images/basketball.png";

export function BallAnimation() {
  return (
    <div
      data-ball-layer
      className="pointer-events-none absolute inset-0 z-[25]"
      aria-hidden
    >
      <div
        data-ball-shadow
        className="absolute left-0 top-0 z-[24] h-5 w-16 will-change-transform md:w-[4.5rem]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(11,16,32,0.45) 0%, transparent 72%)",
          filter: "blur(6px)",
          opacity: 0.28,
        }}
      />

      <div
        data-ball
        className="absolute left-0 top-0 z-[26] h-16 w-16 opacity-100 will-change-transform sm:h-[4.5rem] sm:w-[4.5rem] md:h-20 md:w-20"
        style={{ visibility: "visible" }}
      >
        <div data-ball-spin className="h-full w-full will-change-transform">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-ball-img
            src={BALL_SRC}
            alt=""
            width={512}
            height={512}
            className="block h-full w-full select-none object-contain"
            style={{ background: "transparent" }}
            draggable={false}
            onError={(e) => {
              const img = e.target as HTMLImageElement;
              if (!img.src.endsWith(BALL_SRC_FALLBACK)) {
                img.src = BALL_SRC_FALLBACK;
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
