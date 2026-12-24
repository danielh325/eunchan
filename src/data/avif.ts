import widths from "./avif.json";

const listed: Record<string, number[]> = widths;

/** AVIF copies of a photo as [url, width], smallest first; empty when there are none. */
export function avifSizes(src: string): [url: string, width: number][] {
  const match = /^(.*)__l5e\/assets-v1\/([^/]+)\//.exec(src);
  if (!match) return [];
  const [, base, id] = match;
  return (listed[id] ?? []).map((width) => [`${base}avif/${id}-${width}.avif`, width]);
}
