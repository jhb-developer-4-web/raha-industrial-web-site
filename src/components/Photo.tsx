import manifest from "@/content/image-manifest.json";

type Entry = { path: string; width: number; height: number; widths: number[] };

type Props = {
  /** Key from src/content/images.json. */
  src: string;
  alt: string;
  /** How wide the image is drawn, so the browser downloads no more than it needs. */
  sizes: string;
  className?: string;
  /** Above the fold: do not lazy-load. */
  eager?: boolean;
  /** The page's main image. */
  priority?: boolean;
  style?: React.CSSProperties;
};

export function imageInfo(key: string): Entry {
  const entry = (manifest as Record<string, Entry>)[key];
  if (!entry) throw new Error(`Unknown image "${key}". Add it to src/content/images.json and run: npm run images`);
  return entry;
}

/**
 * AVIF with a WebP fallback in several widths, with intrinsic dimensions so layout never jumps.
 * <picture> is `display: contents` in CSS, so the <img> takes part in layout directly.
 */
export default function Photo({ src, alt, sizes, className, eager, priority, style }: Props) {
  const { path, width, height, widths } = imageInfo(src);
  const set = (ext: string) => widths.map((w) => `${path}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${path}-${widths[widths.length - 1]}.webp`}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={style}
        loading={eager || priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

/**
 * A photograph cropped to fill a frame narrower than itself is drawn wider than the frame,
 * so ask for a file that much wider. `frame` is the frame's width / height.
 */
export function coverSizes(key: string, sizes: string, frame = 4 / 3) {
  const { width, height } = imageInfo(key);
  const k = width / height / frame;
  if (k <= 1.05) return sizes;
  return sizes
    .split(", ")
    .map((part) => part.replace(/(\S+)$/, `calc($1 * ${k.toFixed(2)})`))
    .join(", ");
}

export const productImage = (name: string) => name;
export const cutout = (name: string) => `cutout/${name}`;
