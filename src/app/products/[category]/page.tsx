import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Blocks";
import { ArrowIcon } from "@/components/Icons";
import { ProductGrid, ProductVisual } from "@/components/ProductCard";
import { Breadcrumbs, JsonLd, pageMeta } from "@/components/Seo";
import {
  categories,
  categoryBySlug,
  categoryPath,
  enquiryPath,
  productPath,
  productsIn,
  unlistedIn,
  type CategorySlug,
} from "@/content/products";
import { site } from "@/content/site";
import "@/components/tailwind.css";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = categoryBySlug((await params).category);
  return c ? pageMeta(c.metaTitle, c.metaDescription, categoryPath(c.slug)) : {};
}

const collectionTitle: Record<CategorySlug, string> = {
  "surgical-gowns": "Our surgical gown collection",
  "surgical-packs-drapes": "Our surgical pack collection",
  "orthopedic-packs": "Our orthopedic pack collection",
  "specialty-surgical-packs": "Our specialty pack collection",
  "wound-care-kits": "Our wound care collection",
  "personal-hygiene": "Our personal hygiene collection",
  "maternity-care": "Our maternity care collection",
};

export default async function CategoryPage({ params }: Props) {
  const c = categoryBySlug((await params).category);
  if (!c) notFound();
  const list = productsIn(c.slug);
  const more = unlistedIn(c.slug);

  return (
    <>
      <header className="relative overflow-hidden bg-[linear-gradient(115deg,#ffffff_0%,#ffffff_48%,#e6f4f5_100%)] py-[clamp(1.5rem,3.5vw,3rem)]">
        <div className="wrap grid items-center gap-x-[clamp(2rem,4vw,4rem)] gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <Breadcrumbs
              trail={[
                { name: "Products", path: "/products/" },
                { name: c.name, path: categoryPath(c.slug) },
              ]}
            />
            <p className="mb-3 flex items-center gap-3 text-[0.8125rem] font-bold tracking-[0.18em] text-[#0a6a73] uppercase">
              <span className="h-px w-9 shrink-0 bg-[#0e7c86]" aria-hidden="true" />
              {c.name} collection
            </p>
            <h1 className="mb-4 text-[clamp(2.125rem,3.8vw,3.25rem)] text-[#0f2a3d]">{c.heading}</h1>
            <p className="max-w-[52ch] text-[1.0625rem] text-[#2d4356]">{c.intro}</p>
            <Link href={enquiryPath(list[0]?.slug)} className="btn btn-primary mt-1">
              Enquire about this range <ArrowIcon width={16} height={16} />
            </Link>
            <p className="mt-6 mb-2 text-[0.875rem] font-bold text-[#0f2a3d]">In this range</p>
            <ul className="flex flex-wrap gap-2">
              {list.map((p) => (
                <li key={p.slug}>
                  <Link href={productPath(p)} className="inline-flex min-h-9 items-center rounded-full border border-solid border-[#0e7c86]/60 bg-white/60 px-3.5 text-[0.8438rem] font-semibold text-[#0f2a3d] no-underline transition-colors hover:border-[#0a6a73] hover:bg-[#0a6a73] hover:text-white">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="group">
            <ProductVisual
              src={c.image}
              alt={c.imageAlt}
              fit={c.imageFit}
              sizes="(max-width: 1024px) 92vw, 700px"
              priority
              className={`rounded-[28px] shadow-[0_40px_70px_-44px_rgba(15,42,61,0.8)] ${c.imageFit === "object" ? "aspect-[10/11] sm:aspect-[5/4]" : "aspect-[4/3]"}`}
            />
          </div>
        </div>
      </header>

      <section className="bg-[#e6f4f5] py-(--section)">
        <div className="wrap">
          <h2 className="mb-(--stack) text-[#0f2a3d]" data-reveal="up">
            {collectionTitle[c.slug]}
          </h2>
          <ProductGrid products={list} />
          {more.length > 0 && (
            <div className="mt-(--stack) rounded-[18px] border border-solid border-[#0e7c86]/30 bg-white px-5 py-4" data-reveal="up">
              <h3 className="mb-2">Also in this range</h3>
              <ul>
                {more.map((p) => (
                  <li key={p.slug} className="flex flex-wrap items-center justify-between gap-x-6 py-1.5">
                    <span>
                      <strong className="block text-[#0f2a3d]">{p.name}</strong>
                      <span className="text-[0.9375rem] text-[#2d4356]">{p.summary}</span>
                    </span>
                    <Link href={enquiryPath(p.slug)} className="text-link" aria-label={`Enquire about ${p.name}`}>
                      Enquire <ArrowIcon width={16} height={16} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <nav className="bg-[#ffffff] py-(--section)" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title" className="mb-(--stack) text-[clamp(1.5rem,2.4vw,2rem)] text-[#0f2a3d]">
            Related categories
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {c.related.map((slug) => {
              const r = categoryBySlug(slug)!;
              return (
                <li key={slug}>
                  <Link href={categoryPath(slug)} className="floaty group flex h-full flex-col overflow-hidden rounded-[18px] bg-white text-[#2d4356] no-underline shadow-[0_20px_40px_-32px_rgba(15,42,61,0.7)] transition-[translate] duration-500 hover:-translate-y-1">
                    <ProductVisual src={r.image} alt="" fit={r.imageFit} sizes="(max-width: 767px) 92vw, 410px" className="aspect-[16/9]" />
                    <span className="flex grow items-center justify-between gap-4 px-5 py-4">
                      <span className="text-[0.9063rem] leading-normal">
                        <strong className="mb-1 block text-[1.0625rem] text-[#0f2a3d]">{r.name}</strong>
                        {r.short}
                      </span>
                      <ArrowIcon className="shrink-0 text-[#0a6a73] transition-[translate] duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <CtaBand product={list[0]?.slug} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: c.name,
          itemListElement: list.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: `${site.url}${productPath(p)}`,
          })),
        }}
      />
    </>
  );
}
