import { useLayoutEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { avifSizes } from "@/data/avif";
import { imageDimensions } from "@/data/imageDimensions";

/** Reserve the real aspect ratio, select a right-sized file, and prioritize only visible images. */
export default function AssetImage({ src = "", loading = "lazy", fetchPriority, sizes, width, height, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [visibleAtMount, setVisibleAtMount] = useState(false);
  const dimensions = imageDimensions[src];
  useLayoutEffect(() => {
    const image = ref.current;
    if (!image || !image.getClientRects().length) return;
    const rect = image.getBoundingClientRect();
    setVisibleAtMount(rect.top < window.innerHeight && rect.bottom > 0 && rect.left < window.innerWidth && rect.right > 0);
  }, [src]);
  // React 18 forwards the browser's lowercase attribute without an unknown-prop warning.
  const priority = { fetchpriority: visibleAtMount ? "high" : fetchPriority };
  const wanted = sizes ?? `${dimensions?.width ?? 640}px`;
  const avif = avifSizes(src).map(([url, size]) => `${url} ${size}w`).join(", ");
  const image = <img {...props} {...priority} ref={ref} src={src} srcSet={dimensions?.srcSet} sizes={wanted} width={width ?? dimensions?.width} height={height ?? dimensions?.height} decoding="async" loading={visibleAtMount ? "eager" : loading} />;
  return avif ? <picture className="contents"><source type="image/avif" srcSet={avif} sizes={wanted} />{image}</picture> : image;
}
