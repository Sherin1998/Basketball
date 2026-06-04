import { resetManufacturingSnapScroll } from "@/lib/manufacturing-snap";

export const MANUFACTURING_VIDEO_EVENT = "apex-open-manufacturing-video";
export const MANUFACTURING_VIDEO_STORAGE_KEY = "apex-play-manufacturing-video";

export const MANUFACTURING_PATH = "/manufacturing";

/** Tell ManufacturingSection to open the fullscreen video. */
export function openManufacturingVideo(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(MANUFACTURING_VIDEO_EVENT));
}

/** Navigate to the manufacturing page and play the intro video. */
export function navigateToManufacturing(): void {
  if (typeof window === "undefined") return;

  if (window.location.pathname === MANUFACTURING_PATH) {
    resetManufacturingSnapScroll();
    window.setTimeout(() => openManufacturingVideo(), 350);
    return;
  }

  sessionStorage.setItem(MANUFACTURING_VIDEO_STORAGE_KEY, "1");
  window.location.href = MANUFACTURING_PATH;
}

/** From another route: open manufacturing page with video on load. */
export function goToManufacturingWithVideo(): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(MANUFACTURING_VIDEO_STORAGE_KEY, "1");
  window.location.href = MANUFACTURING_PATH;
}
