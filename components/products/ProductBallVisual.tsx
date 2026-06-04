import Image from "next/image";
import type { ApexProduct } from "@/lib/products-data";
import { productImageSrc } from "@/lib/products-data";

type ProductBallVisualProps = {
  product: ApexProduct;
  size?: "card" | "carousel" | "modal";
};

const sizeClasses = {
  card: "h-28 w-28 md:h-32 md:w-32",
  carousel: "h-36 w-36 md:h-44 md:w-44",
  modal: "h-44 w-44 md:h-52 md:w-52",
} as const;

const sizeHints = {
  card: "(max-width: 128px) 128px",
  carousel: "(max-width: 176px) 176px",
  modal: "(max-width: 208px) 208px",
} as const;

export function ProductBallVisual({
  product,
  size = "card",
}: ProductBallVisualProps) {
  const dim = sizeClasses[size];

  return (
    <div className={`relative ${dim} shrink-0`} aria-hidden>
      <div
        className="absolute inset-[8%] rounded-full opacity-30 blur-lg"
        style={{
          background: `radial-gradient(circle, ${product.color.primary}55 0%, transparent 70%)`,
        }}
      />
      <Image
        src={productImageSrc(product.id)}
        alt=""
        fill
        className="object-contain drop-shadow-[0_12px_28px_rgba(15,23,42,0.18)]"
        sizes={sizeHints[size]}
        priority={false}
      />
    </div>
  );
}
