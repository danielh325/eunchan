export const sectionImports = {
  work: () => import("@/components/signal/WorkSections"),
  research: () => import("@/components/signal/ResearchSections"),
  projects: () => import("@/components/signal/ProjectSections"),
  awards: () => import("@/components/signal/AwardSections"),
  gallery: () => import("@/components/GallerySection"),
};

type SectionId = keyof typeof sectionImports;
export const isSection = (id: string): id is SectionId => id in sectionImports;
export const loadPage = (id: SectionId) => Promise.all([import("./ContentPage"), sectionImports[id]()]);

/** Fetch the other pages' code (a few KB each) so navigation is instant. */
export function preloadPages() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  import("./ContentPage").catch(() => undefined);
  Object.values(sectionImports).forEach((load) => { load().catch(() => undefined); });
}
