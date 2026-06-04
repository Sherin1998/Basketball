import type { StarRating as StarRatingValue } from "@/lib/products-data";

type StarRatingProps = {
  value: StarRatingValue;
  max?: StarRatingValue;
  className?: string;
};

export function StarRating({
  value,
  max = 5,
  className = "",
}: StarRatingProps) {
  return (
    <span
      className={`inline-flex gap-0.5 text-accent ${className}`}
      aria-label={`${value} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={i < value ? "opacity-100" : "opacity-25"}
          aria-hidden
        >
          ★
        </span>
      ))}
    </span>
  );
}
