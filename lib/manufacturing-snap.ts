export const MFG_PANEL_CARDS_ID = "mfg-panel-cards";

const NAV_OFFSET_PX = 128;

export function scrollManufacturingSnapTo(
  panelId: string,
  behavior: ScrollBehavior = "smooth"
): void {
  const panel = document.getElementById(panelId);
  if (!panel) return;

  const top =
    panel.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX;

  window.scrollTo({ top: Math.max(0, top), behavior });
}

export function scrollToManufacturingCards(
  behavior: ScrollBehavior = "smooth"
): void {
  scrollManufacturingSnapTo(MFG_PANEL_CARDS_ID, behavior);
}

export function resetManufacturingSnapScroll(): void {
  scrollManufacturingSnapTo("mfg-panel-intro", "auto");
}
