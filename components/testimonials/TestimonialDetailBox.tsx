import type { PlayerTestimonial } from "@/lib/testimonials-data";

type TestimonialDetailBoxProps = {
  player: PlayerTestimonial;
  placement: "above" | "below";
  visible: boolean;
};

export function TestimonialDetailBox({
  player,
  placement,
  visible,
}: TestimonialDetailBoxProps) {
  const positionClass =
    placement === "above"
      ? "bottom-[calc(100%+0.75rem)] left-1/2"
      : "top-[calc(100%+0.75rem)] left-1/2";

  return (
    <div
      role="tooltip"
      className={`pointer-events-none absolute z-[80] w-[min(18rem,calc(100vw-2.5rem))] -translate-x-1/2 rounded-2xl border border-border/80 bg-white px-5 py-4 shadow-[0_24px_56px_-18px_rgba(15,23,42,0.35)] ring-1 ring-primary/5 transition-[opacity,transform,visibility] duration-300 ease-out ${positionClass} ${
        visible
          ? "visible scale-100 opacity-100"
          : "invisible scale-[0.97] opacity-0"
      }`}
    >
      <p className="font-body text-base font-bold leading-snug text-primary">
        {player.name}
      </p>
      <p className="mt-1 font-label text-xs font-semibold uppercase tracking-wide text-accent">
        {player.team}
      </p>
      <div className="my-3 h-px w-full bg-border" aria-hidden />
      <blockquote className="font-body text-sm leading-relaxed text-secondary md:text-[0.9375rem]">
        &ldquo;{player.quote}&rdquo;
      </blockquote>
    </div>
  );
}
