"use client";

/**
 * Ambient VFX for the hero→gallery panel. CSS-only so scroll/FLIP timelines stay intact.
 */
export function GalleryVfx() {
  return (
    <div
      data-gallery-vfx
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      aria-hidden
    >
      <div className="gallery-vfx-orb gallery-vfx-orb-a" />
      <div className="gallery-vfx-orb gallery-vfx-orb-b" />
      <div className="gallery-vfx-scan" />
      <div className="gallery-vfx-grain" />
      <div className="gallery-vfx-vignette" />
    </div>
  );
}
