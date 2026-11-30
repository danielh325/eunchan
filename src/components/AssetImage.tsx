import { useLayoutEffect, useRef, useState, type ImgHTMLAttributes } from "react";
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
  return <img {...props} {...priority} ref={ref} src={src} srcSet={dimensions?.srcSet} sizes={sizes ?? `${dimensions?.width ?? 640}px`} width={width ?? dimensions?.width} height={height ?? dimensions?.height} decoding="async" loading={visibleAtMount ? "eager" : loading} />;
}