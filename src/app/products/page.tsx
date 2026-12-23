import Link from "next/link";
import type { CSSProperties } from "react";
import { CtaBand } from "@/components/Blocks";
import HeroVideo from "@/components/HeroVideo";
import { ArrowIcon } from "@/components/Icons";
import { ProductGrid, ProductVisual } from "@/components/ProductCard";
import { Breadcrumbs, pageMeta } from "@/components/Seo";
import { categories, categoryPath, productsIn, unlistedIn } from "@/content/products";
import "@/components/tailwind.css";

export const metadata = pageMeta(
  "Surgical and Hygiene Product Catalogue",
  "Browse surgical gowns, drapes and procedure packs, dressing and dialysis kits, sanitary napkins and maternity pads. Enquire about any product.",
  "/products/",
);

/* Three real products make up the hero picture. */
const collage = [
  { src: "p-disposable-surgical-gown", alt: "Blue disposable surgical gown", fit: "object" as const, place: "row-span-2" },
  { src: "p-total-knee-replacement-pack", alt: "Knee draped for total knee replacement", fit: "scene" as const, place: "" },
  { src: "cat-maternity", alt: "Women's Life Care maternity pad pack", fit: "scene" as const, place: "" },
];

export default function Products() {
  return (
    <>
      <header className="video-head tone-forest relative isolate overflow-hidden py-[clamp(1.5rem,3.5vw,3rem)]" style={{ "--bg": "#0f2a3d" } as CSSProperties}>
        <HeroVideo stillOnPhones />
        <div className="wrap grid items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <Breadcrumbs trail={[{ name: "Products", path: "/products/" }]} />
            <h1 className="mb-4 text-white">Our products</h1>
            <span className="mb-4 block h-[3px] w-20 rounded-full bg-[#0e7c86]" aria-hidden="true" />
            <p className="lead">
              Medical and surgical disposables, personal hygiene and maternity care. Prices and pack configurations are quoted on
              enquiry.
            </p>
          </div>
          <div className="grid aspect-[16/10] grid-cols-[minmax(0,4fr)_minmax(0,5fr)] grid-rows-2 gap-3">
            {collage.map((c) => (
              <ProductVisual key={c.src} src={c.src} alt={c.alt} fit={c.fit} sizes="(max-width: 1024px) 50vw, 380px" priority className={`rounded-[18px] ${c.place}`} />
            ))}
          </div>
        </div>
      </header>

      <nav className="sticky top-(--header) z-20 bg-[#ffffff] shadow-[0_10px_20px_-18px_rgba(15,42,61,0.7)]" aria-label="Jump to a category">
        <ul className="wrap flex gap-1.5 overflow-x-auto py-2 [scrollbar-width:none]">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0">
              <a href={`#${c.slug}`} className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.875rem] font-bold whitespace-nowrap text-[#0f2a3d] no-underline transition-colors hover:bg-[#0a6a73] hover:text-white">
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {categories.map((c, i) => (
        <section key={c.slug} id={c.slug} className={`scroll-mt-8 py-(--section) ${i % 2 ? "bg-[#e6f4f5]" : "bg-[#ffffff]"}`}>
          <div className="wrap">
            <div className="mb-(--stack) grid items-center gap-x-[clamp(2rem,4vw,4rem)] gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <div data-reveal="up" className={i % 2 ? "lg:order-2" : ""}>
                <h2 className="mb-3 text-[#0f2a3d]">{c.name}</h2>
                <p className="mb-5 max-w-[46ch] text-[1.0625rem] text-[#2d4356]">{c.short}</p>
                <Link href={categoryPath(c.slug)} className="btn btn-primary" aria-label={`Explore category: ${c.name}`}>
                  Explore category <ArrowIcon width={16} height={16} />
                </Link>
              </div>
              <Link href={categoryPath(c.slug)} tabIndex={-1} aria-hidden="true" data-reveal="up" className="group block delay-150">
                <span className="floaty block">
                <ProductVisual
                  src={c.image}
                  alt=""
                  fit={c.imageFit}
                  sizes="(max-width: 1024px) 92vw, 700px"
                  className="aspect-[16/9] rounded-[22px] shadow-[0_30px_54px_-36px_rgba(15,42,61,0.8)]"
                />
                </span>
              </Link>
            </div>
            <ProductGrid products={productsIn(c.slug)} />
            {unlistedIn(c.slug).length > 0 && (
              <p className="mt-5 mb-0 text-[#2d4356]">Also in this range: {unlistedIn(c.slug).map((p) => p.name).join(", ")}.</p>
            )}
          </div>
        </section>
      ))}

      <CtaBand title="Can't see what your theatre uses?" text="Send us the pack list or a sample specification and we will tell you what we can supply." />
    </>
  );
}
