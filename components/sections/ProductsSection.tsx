"use client";

import { useCallback, useState } from "react";
import { brand, colors, gradients } from "@/lib/design-system";
import {
  apexProducts,
  getProductById,
  productsSectionCopy,
} from "@/lib/products-data";
import { ProductComparisonTable } from "@/components/products/ProductComparisonTable";
import { ProductModal } from "@/components/products/ProductModal";
import { ProductShowcaseCarousel } from "@/components/products/ProductShowcaseCarousel";

export function ProductsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedProduct = selectedId ? getProductById(selectedId) : null;

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedId(null);
  }, []);

  return (
    <section
      id="products"
      className="scroll-mt-20 border-t border-border bg-white py-section md:scroll-mt-24 md:py-section-md lg:py-section-lg"
    >
      <div className="mx-auto max-w-container px-4 md:px-8 lg:px-12">
        <header className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-white to-testimonials/30 px-6 py-10 md:rounded-3xl md:px-10 md:py-12 lg:px-14">
          <div
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-70 md:h-72 md:w-72"
            style={{ background: gradients.heroBallGlow }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent"
            aria-hidden
          />

          <div className="relative max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-accent/25 bg-white px-3 py-1 font-label text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent-deep shadow-sm">
                {brand.name}
              </span>
              <span className="font-label text-[0.65rem] font-medium uppercase tracking-[0.16em] text-charcoal">
                {apexProducts.length} product lines
              </span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(2.25rem,6vw,3.75rem)] uppercase leading-[0.92] tracking-wide text-primary">
              {productsSectionCopy.eyebrow}
            </h2>

            <div
              className="mt-5 h-1 w-14 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${colors.accent.DEFAULT}, ${colors.accent.deep})`,
              }}
              aria-hidden
            />

            <p className="mt-5 font-display text-xl uppercase tracking-wide text-primary md:text-2xl">
              {productsSectionCopy.title}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary md:text-lg md:leading-relaxed">
              {productsSectionCopy.intro}
            </p>
          </div>
        </header>

        <ProductShowcaseCarousel onSelect={handleSelect} />

        <ProductComparisonTable onSelect={handleSelect} />
      </div>

      <ProductModal product={selectedProduct ?? null} onClose={handleClose} />
    </section>
  );
}
