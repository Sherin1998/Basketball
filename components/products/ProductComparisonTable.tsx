"use client";

import Image from "next/image";
import type { ApexProduct } from "@/lib/products-data";
import { apexProducts, productImageSrc, productsSectionCopy } from "@/lib/products-data";
import { colors } from "@/lib/design-system";
import { StarRating } from "@/components/products/StarRating";
import type { StarRating as StarRatingValue } from "@/lib/products-data";

type ProductComparisonTableProps = {
  onSelect: (id: string) => void;
};

function shortProductName(name: string) {
  return name.replace(/^Apex\s+/i, "");
}

function RatingCell({ value, label }: { value: StarRatingValue; label: string }) {
  const pct = (value / 5) * 100;

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="sr-only">
        {label}: {value} out of 5
      </span>
      <StarRating value={value} className="text-[0.85rem]" />
      <div className="h-1.5 w-full max-w-[5.5rem] overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${colors.accent.DEFAULT}, ${colors.accent.deep})`,
          }}
        />
      </div>
    </div>
  );
}

export function ProductComparisonTable({ onSelect }: ProductComparisonTableProps) {
  return (
    <div className="mt-16 md:mt-20">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
            Compare specs
          </p>
          <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-primary md:text-3xl">
            {productsSectionCopy.comparisonTitle}
          </h3>
        </div>
        <p className="max-w-xs text-sm text-charcoal md:text-right">
          Select a row to open full product details.
        </p>
      </div>

      <div className="mt-8 hidden overflow-hidden rounded-2xl border border-border bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.2)] md:block md:rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-navy text-white">
                <th className="sticky left-0 z-10 bg-navy px-5 py-4 font-label text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/90 md:px-6">
                  Product
                </th>
                <th className="px-4 py-4 font-label text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/80 md:px-5">
                  Material
                </th>
                <th className="px-4 py-4 font-label text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/80 md:px-5">
                  Best for
                </th>
                <th className="px-4 py-4 text-center font-label text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/80 md:px-5">
                  Grip
                </th>
                <th className="px-4 py-4 text-center font-label text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/80 md:px-5">
                  Durability
                </th>
                <th className="px-4 py-4 text-right font-label text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/80 md:px-6">
                  From
                </th>
              </tr>
            </thead>
            <tbody>
              {apexProducts.map((product, index) => (
                <ComparisonRow
                  key={product.id}
                  product={product}
                  index={index}
                  onSelect={onSelect}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:hidden">
        {apexProducts.map((product) => (
          <ComparisonMobileCard
            key={product.id}
            product={product}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}

function ComparisonRow({
  product,
  index,
  onSelect,
}: {
  product: ApexProduct;
  index: number;
  onSelect: (id: string) => void;
}) {
  return (
    <tr
      className={`group border-b border-border/80 transition-colors last:border-b-0 hover:bg-gradient-to-r hover:from-accent/[0.06] hover:to-transparent ${
        index % 2 === 0 ? "bg-white" : "bg-surface/40"
      }`}
    >
      <td
        className={`sticky left-0 z-10 px-4 py-4 shadow-[4px_0_12px_-4px_rgba(15,23,42,0.08)] transition-colors group-hover:bg-surface md:px-5 ${
          index % 2 === 0 ? "bg-white" : "bg-surface/40"
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(product.id)}
          className="flex w-full min-w-[10.5rem] items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span
            className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-border bg-surface shadow-sm"
            style={{
              boxShadow: `0 0 0 2px ${product.color.primary}22`,
            }}
          >
            <Image
              src={productImageSrc(product.id)}
              alt=""
              fill
              className="object-contain p-0.5"
              sizes="44px"
            />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-base uppercase tracking-wide text-primary group-hover:text-accent-deep">
              {shortProductName(product.name)}
            </span>
            <span className="mt-0.5 block font-label text-[0.6rem] uppercase tracking-wider text-charcoal">
              {product.line}
            </span>
          </span>
        </button>
      </td>
      <td className="max-w-[11rem] px-4 py-4 text-secondary md:px-5">
        <span className="line-clamp-2 leading-snug">{product.material}</span>
      </td>
      <td className="max-w-[10rem] px-4 py-4 md:px-5">
        <span className="inline-block rounded-md border border-border bg-white px-2.5 py-1 text-xs leading-snug text-charcoal">
          {product.bestFor}
        </span>
      </td>
      <td className="px-4 py-4 md:px-5">
        <RatingCell value={product.grip} label="Grip" />
      </td>
      <td className="px-4 py-4 md:px-5">
        <RatingCell value={product.durability} label="Durability" />
      </td>
      <td className="px-4 py-4 text-right md:px-6">
        <span className="font-label text-sm font-semibold text-accent-deep">
          {product.priceFrom}
        </span>
      </td>
    </tr>
  );
}

function ComparisonMobileCard({
  product,
  onSelect,
}: {
  product: ApexProduct;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(product.id)}
      className="w-full rounded-xl border border-border bg-surface p-4 text-left shadow-sm transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="flex items-center gap-3">
        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border bg-white">
          <Image
            src={productImageSrc(product.id)}
            alt=""
            fill
            className="object-contain p-1"
            sizes="48px"
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg uppercase tracking-wide text-primary">
            {shortProductName(product.name)}
          </p>
          <p className="text-xs text-charcoal">{product.line}</p>
        </div>
        <span className="font-label text-sm font-semibold text-accent-deep">
          {product.priceFrom}
        </span>
      </div>
      <p className="mt-3 text-sm text-secondary">{product.material}</p>
      <p className="mt-2 text-xs text-charcoal">{product.bestFor}</p>
      <div className="mt-4 flex justify-between gap-4 border-t border-border pt-3">
        <div className="flex-1">
          <p className="font-label text-[0.6rem] uppercase tracking-wider text-charcoal">
            Grip
          </p>
          <div className="mt-1">
            <StarRating value={product.grip} />
          </div>
        </div>
        <div className="flex-1">
          <p className="font-label text-[0.6rem] uppercase tracking-wider text-charcoal">
            Durability
          </p>
          <div className="mt-1">
            <StarRating value={product.durability} />
          </div>
        </div>
      </div>
    </button>
  );
}
