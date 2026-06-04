/** Smooth-scroll to an in-page section by id (includes `#`). */
export function scrollToSection(hash: string): boolean {
  const id = hash.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return false;

  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", hash.startsWith("#") ? hash : `#${id}`);
  return true;
}

/** Navigate home then scroll to a section (e.g. from /about). */
export function goToHomeSection(hash: string): void {
  const normalized = hash.startsWith("#") ? hash : `#${hash}`;
  window.location.href = `/${normalized}`;
}
