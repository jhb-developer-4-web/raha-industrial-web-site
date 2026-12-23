import Link from "next/link";
import type { CSSProperties } from "react";
import { enquiryPath, productPath, type Product } from "@/content/products";
import { ArrowIcon } from "./Icons";
import Photo from "./Photo";
import "./tailwind.css";

/* Shared by the products overview, the category pages and the product pages, so all three look like one range. */

/** A studio backdrop for pictures shot on white: the white melts into it, so nothing sits in a white box. */
export const STUDIO = "bg-[radial-gradient(80%_70%_at_50%_36%,#ffffff_0%,#f7fbfb_55%,#e6f4f5_100%)]";

export function ProductVisual({
  src,
  alt,
  fit,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  /** "object": product on white or cut out, shown whole. "scene": photograph, fills the frame. */
  fit: "object" | "scene";
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const object = fit === "object";
  return (
    <div className={`relative isolate overflow-hidden ${object ? STUDIO : "bg-[#e6f4f5]"} ${className}`}>
      {object && <span className="absolute inset-x-[22%] bottom-[4%] h-[4%] rounded-[50%] bg-[#0f2a3d]/20 blur-md" aria-hidden="true" />}
      <Photo
        src={src}
        alt={alt}
        sizes={sizes}
        priority={priority}
        className={`absolute inset-0 h-full w-full transition-[scale] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.045] ${object ? "object-contain p-[5%] mix-blend-multiply" : "object-cover"}`}
      />
    </div>
  );
}

export function ProductCard({ product, heading: Heading = "h3", sizes = "(max-width: 700px) 46vw, 420px" }: { product: Product; heading?: "h2" | "h3"; sizes?: string }) {
  return (
    <article
      className="floaty group flex h-full flex-col overflow-hidden rounded-[18px] bg-white ring-1 ring-[#0f2a3d]/8 shadow-[0_22px_44px_-32px_rgba(15,42,61,0.7)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1.5 hover:shadow-[0_34px_52px_-30px_rgba(15,42,61,0.75)]"
      style={{ "--heading": "#0f2a3d", "--link": "#0a6a73", "--text": "#2d4356" } as CSSProperties}
    >
      <Link href={productPath(product)} tabIndex={-1} aria-hidden="true" className="block">
        <ProductVisual src={product.image!} alt="" fit={product.fit ?? "object"} sizes={sizes} className="aspect-[4/3]" />
      </Link>
      <div className="flex grow flex-col px-3.5 pt-3.5 pb-2 sm:px-5 sm:pt-4 sm:pb-3">
        <Heading className="mb-1.5 font-(family-name:--font-manrope) text-[0.9688rem] leading-snug font-extrabold tracking-normal text-[#0f2a3d] sm:text-[1.125rem]">
          <Link href={productPath(product)} className="no-underline hover:underline">
            {product.name}
          </Link>
        </Heading>
        <p className="mb-2 grow text-[0.8438rem] leading-normal text-[#4a6071] sm:text-[0.9375rem]">{product.summary}</p>
        <div className="flex flex-wrap items-center justify-between gap-x-3 text-[0.875rem]">
          <Link href={productPath(product)} className="text-link min-h-11" aria-label={`View details of ${product.name}`}>
            View details <ArrowIcon width={15} height={15} />
          </Link>
          <Link href={enquiryPath(product.slug)} className="text-link min-h-11" aria-label={`Enquire about ${product.name}`}>
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Cards in a row of up to four on wide screens, two on phones. */
export function ProductGrid({ products, heading }: { products: Product[]; heading?: "h2" | "h3" }) {
  const cols = products.length === 4 ? "lg:grid-cols-4" : products.length === 2 ? "lg:grid-cols-2 lg:max-w-[52rem]" : "lg:grid-cols-3";
  return (
    <ul className={`grid grid-cols-2 gap-3.5 sm:gap-5 ${cols}`}>
      {products.map((p, i) => (
        <li key={p.slug} data-reveal="up" className={["", "delay-100", "delay-200", "delay-300"][i % (products.length === 4 ? 4 : 3)]}>
          <ProductCard product={p} heading={heading} />
        </li>
      ))}
    </ul>
  );
}
