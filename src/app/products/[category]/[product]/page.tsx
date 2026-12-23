import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, ChatIcon, PhoneIcon } from "@/components/Icons";
import { ProductGrid } from "@/components/ProductCard";
import ProductGallery, { type GalleryImage } from "@/components/ProductGallery";
import { Breadcrumbs, pageMeta } from "@/components/Seo";
import { categoryBySlug, categoryPath, enquiryPath, productPath, products, productsIn } from "@/content/products";
import { site, whatsappLink } from "@/content/site";
import "@/components/tailwind.css";

type Props = { params: Promise<{ category: string; product: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  products.filter((p) => p.featured).map((p) => ({ category: p.category, product: p.slug }));

const find = (category: string, slug: string) => products.find((p) => p.featured && p.category === category && p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, product } = await params;
  const p = find(category, product);
  if (!p) return {};
  return pageMeta(p.name, `${p.summary} From ${site.company}, Chennai. Enquire for specs and a quote.`, productPath(p));
}

export default async function ProductPage({ params }: Props) {
  const { category, product } = await params;
  const p = find(category, product);
  const c = categoryBySlug(category);
  if (!p || !c) notFound();
  const siblings = productsIn(c.slug)
    .filter((s) => s.slug !== p.slug)
    .slice(0, 4);

  const images: GalleryImage[] = [{ src: p.image!, alt: p.alt ?? p.name, fit: p.fit ?? "object", label: "Main picture" }];
  if (p.catalogue) images.push({ src: p.catalogue, alt: `${p.name}, as pictured in the catalogue`, fit: "plain", label: "Catalogue picture" });

  return (
    <>
      <div className="bg-[#ffffff] pt-5 pb-(--section)">
        <div className="wrap">
          <Breadcrumbs
            trail={[
              { name: "Products", path: "/products/" },
              { name: c.name, path: categoryPath(c.slug) },
              { name: p.name, path: productPath(p) },
            ]}
          />
          <div className="grid items-start gap-x-[clamp(2rem,4vw,4rem)] gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
            <div className="lg:sticky lg:top-[calc(var(--header)+1rem)]">
              <ProductGallery images={images} />
            </div>
            <div>
              <Link href={categoryPath(c.slug)} className="mb-1 inline-flex min-h-11 items-center gap-3 text-[0.8125rem] font-bold tracking-[0.18em] text-[#0a6a73] uppercase no-underline hover:underline">
                <span className="h-px w-9 shrink-0 bg-[#0e7c86]" aria-hidden="true" />
                {c.name}
              </Link>
              <h1 className="mb-3 text-[clamp(2rem,3.4vw,3rem)] text-[#0f2a3d]">{p.name}</h1>
              <p className="max-w-[54ch] text-[1.125rem] text-[#2d4356]">{p.description ?? p.summary}</p>
              {p.includes && (
                <>
                  <h2 className="mt-5 mb-2 font-(family-name:--font-manrope) text-[1.0625rem] font-extrabold tracking-normal text-[#0f2a3d]">Typically includes</h2>
                  <ul className="grid gap-x-6 sm:grid-cols-2">
                    {p.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 border-0 border-b border-solid border-[#0e7c86]/35 py-2 text-[0.9375rem]">
                        <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0e7c86]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={enquiryPath(p.slug)} className="btn btn-primary grow basis-full">
                  Enquire about this product <ArrowIcon width={16} height={16} />
                </Link>
                <a href={whatsappLink(`Hello, I would like details of the ${p.name}.`)} className="btn btn-line grow" target="_blank" rel="noopener">
                  <ChatIcon /> WhatsApp
                </a>
                <a href={site.phoneHref} className="btn btn-line grow">
                  <PhoneIcon /> Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-[#e6f4f5] py-(--section)">
        <div className="wrap" data-reveal="up">
          <h2 className="mb-(--stack) text-[#0f2a3d]">Product overview</h2>
          <dl className="grid gap-5 md:grid-cols-3">
            {[
              ["In short", p.summary],
              ["Range", `${c.name}: ${c.short}`],
              ["Contents and sizes", "Contents, sizes, fabric weight and packing are confirmed with each enquiry."],
            ].map(([term, text]) => (
              <div key={term} className="floaty rounded-[18px] bg-[#ffffff] px-5 py-5 shadow-[0_24px_38px_-30px_rgba(15,42,61,0.7)]">
                <dt className="mb-2 flex items-center gap-3 font-extrabold text-[#0f2a3d]">
                  <span className="h-[3px] w-7 shrink-0 rounded-full bg-[#0e7c86]" aria-hidden="true" />
                  {term}
                </dt>
                <dd className="text-[0.9688rem] text-[#2d4356]">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {siblings.length > 0 && (
        <section className="bg-white py-(--section)">
          <div className="wrap">
            <div className="section-head">
              <h2>More in {c.name}</h2>
              <Link href={categoryPath(c.slug)} className="text-link">
                See all <ArrowIcon width={16} height={16} />
              </Link>
            </div>
            <ProductGrid products={siblings} />
          </div>
        </section>
      )}
    </>
  );
}
