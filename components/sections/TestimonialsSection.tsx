"use client";

import { TestimonialStaggerGrid } from "@/components/testimonials/TestimonialStaggerGrid";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-border bg-[#F8F8F6] py-section md:scroll-mt-24 md:py-section-md lg:py-section-lg"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-container px-4 md:px-8 lg:px-12">
        <div className="overflow-visible rounded-[1.75rem] border border-border/80 bg-white px-4 py-8 shadow-[0_24px_64px_-32px_rgba(15,23,42,0.12)] md:rounded-[2rem] md:px-8 md:py-10 lg:px-12 lg:py-12">
          <TestimonialStaggerGrid />
        </div>
      </div>
    </section>
  );
}
