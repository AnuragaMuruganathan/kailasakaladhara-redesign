/* eslint-disable @next/next/no-img-element */
import manifest from "@/lib/images.json";

type Entry = { w: number; h: number; src: string; srcSet: string[] };
const images = manifest as Record<string, Entry>;

export function imgSrc(name: string) {
  const e = images[name];
  if (!e) throw new Error(`Unknown image: ${name}`);
  return e.src;
}

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  position?: string;
  fit?: "cover" | "contain";
  /** scale from 1.12 to 1 while the section scrolls (frame must clip) */
  drift?: boolean;
};

/** Pre-optimised WebP with width/height (no CLS), srcset when variants exist, lazy below the fold. */
export default function Pic({ name, alt, sizes = "100vw", priority, className, position, fit, drift }: Props) {
  const e = images[name];
  if (!e) throw new Error(`Unknown image: ${name}`);
  return (
    <img
      src={e.src}
      srcSet={e.srcSet.length > 1 ? e.srcSet.join(", ") : undefined}
      sizes={e.srcSet.length > 1 ? sizes : undefined}
      width={e.w}
      height={e.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={position || fit ? { objectPosition: position, objectFit: fit } : undefined}
      draggable={false}
      data-drift={drift || undefined}
    />
  );
}
