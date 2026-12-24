export const sectionImports = {
  work: () => import("@/components/signal/WorkSections"),
  research: () => import("@/components/signal/ResearchSections"),
  projects: () => import("@/components/signal/ProjectSections"),
  awards: () => import("@/components/signal/AwardSections"),
  gallery: () => import("@/components/GallerySection"),
};

/** Fetch the other pages' code (a few KB each) so navigation is instant. */
export function preloadPages() {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  import("./ContentPage").catch(() => undefined);
  Object.values(sectionImports).forEach((load) => { load().catch(() => undefined); });
}
