import Link from "next/link";
import { CtaBand, ReviewNote } from "@/components/Blocks";
import HeroPodium from "@/components/HeroPodium";
import HeroVideo from "@/components/HeroVideo";
import RangeShowcase, { type RangeItem } from "@/components/RangeShowcase";
import { ArrowIcon } from "@/components/Icons";
import ManufacturingStory from "@/components/ManufacturingStory";
import LayerDiagram from "@/components/LayerDiagram";
import Photo, { cutout, productImage } from "@/components/Photo";
import { pageMeta } from "@/components/Seo";
import { categoryBySlug, categoryPath, products, type CategorySlug } from "@/content/products";
import { brochureClaims, publishing, site } from "@/content/site";

export const metadata = {
  ...pageMeta(
    "Surgical Disposables, Hygiene & Maternity Products in Chennai",
    "Disposable surgical gowns, drapes and procedure packs, sanitary napkins and maternity pads, made in Chennai under the Women's Life Care brand.",
    "/",
  ),
  title: { absolute: "Women's Life Care | Surgical & Hygiene Products, Chennai" },
};

/*
 * The range showcase: each family, with some of its products between them. `image` is a finished banner (see
 * src/content/images.json).
 */
type Slide = { image: string; alt: string } & ({ category: CategorySlug; name?: string; text?: string } | { product: string });

const range: Slide[] = [
  { category: "surgical-gowns", image: "range-gowns", alt: "Surgical gowns: a disposable surgical gown, a patient gown and a scrub suit" },
  { category: "surgical-packs-drapes", image: "range-packs", alt: "General surgical pack: gowns, towels, drapes and covers in sizes M, L and XL", text: "General, cardiac and orthopedic packs assembled around the procedure." },
  { product: "cardiovascular-drape-pack", image: "range-cabg", alt: "Surgical team with a cardiovascular drape in place" },
  { category: "orthopedic-packs", image: "range-orthopedic", alt: "Surgical team arranging an orthopedic drape around a knee" },
  { product: "total-knee-replacement-pack", image: "range-knee", alt: "Knee draped for total knee replacement" },
  { category: "specialty-surgical-packs", image: "range-specialty", alt: "Specialty surgical products: a fenestrated drape in use", name: "Specialty Surgical Products" },
  { product: "lscs-pack", image: "range-lscs", alt: "Caesarean drape with a fluid collection pouch" },
  { product: "laparoscopy-pack", image: "range-laparoscopy", alt: "Laparoscopy drape with ports in place" },
  { product: "ophthalmic-drape", image: "range-ophthalmic", alt: "Ophthalmic drape with a single-eye aperture" },
  { category: "wound-care-kits", image: "range-wound", alt: "Wound care and medical kits: dressings, gauze, bandage, scissors and forceps" },
  { product: "dialysis-kit", image: "range-dialysis", alt: "Dialysis kit contents laid out on a tray" },
  { category: "personal-hygiene", image: "range-hygiene", alt: "Personal hygiene: Women's Life Care sanitary napkin pack and napkin" },
  { category: "maternity-care", image: "range-maternity", alt: "Maternity care: Women's Life Care maternity pad pack and belted pad" },
  { product: "xxxl-sticky-maternity-pad", image: "range-xxxlpad", alt: "XXXL sticky maternity pad" },
];

const items: RangeItem[] = range.map((slide) => {
  const { image, alt } = slide;
  if ("product" in slide) {
    const p = products.find((x) => x.slug === slide.product)!;
    return { href: `${categoryPath(p.category)}${p.slug}/`, name: p.name, text: p.summary, cta: "View product", image, alt };
  }
  const c = categoryBySlug(slide.category)!;
  return { href: categoryPath(slide.category), name: slide.name ?? c.name, text: slide.text ?? c.short, cta: "Explore category", image, alt };
});

const reasonIcons = {
  shield: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4",
  factory: "M3 21V11l6 3v-3l6 3V6h3v15z M7 17h2 M12 17h2",
  people: "M9 11a3 3 0 100-6 3 3 0 000 6z M3 20c0-3 2.5-5 6-5s6 2 6 5 M17 11a2.5 2.5 0 100-5 M16 15c3 0 5 1.5 5 4",
  layers: "M12 3l9 5-9 5-9-5z M3 12.5l9 5 9-5 M3 17l9 5 9-5",
};

function ReasonIcon({ name }: { name: keyof typeof reasonIcons }) {
  return (
    <span className="reason-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={reasonIcons[name]} />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero tone-forest">
        <HeroVideo />
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1>
              <span className="line">
                <span>Care beyond products.</span>
              </span>
              <span className="line">
                <span>Commitment beyond expectations.</span>
              </span>
            </h1>
            <div className="hero-side">
              <p>
                Surgical, hygiene and maternity care products, developed around the needs of healthcare professionals and everyday
                wellness.
              </p>
              <div className="actions">
                <Link href="/products/" className="btn btn-glass btn-glass-light">
                  Explore our products
                  <ArrowIcon width={18} height={18} />
                </Link>
                <Link href="/contact/" className="btn btn-glass btn-glass-dark">
                  Contact our team
                  <ArrowIcon width={18} height={18} />
                </Link>
              </div>
            </div>
          </div>
          <HeroPodium />
        </div>
      </section>

      <ManufacturingStory />

      <section className="section tone-mist range-band">
        <div className="wrap">
          <div className="section-head" data-reveal="up">
            <h2>The range, from gown to maternity pad</h2>
            <Link href="/products/" className="text-link">
              All products <ArrowIcon width={16} height={16} />
            </Link>
          </div>
        </div>
        <div data-reveal="up">
          <RangeShowcase items={items} />
        </div>
      </section>

      <section className="section tone-white why-band">
        <div className="wrap why">
          <figure className="why-figure">
            <div className="media media-scene" data-reveal="image">
              <Photo src="why-manufacturing" alt="Women in blue gowns, caps and masks folding blue surgical drapes on a production line" sizes="(max-width: 960px) 92vw, 540px" />
            </div>
          </figure>
          <div>
            <h2 data-reveal="up">Why choose Women&apos;s Life Care</h2>
            <dl className="reasons">
              <div data-reveal="up">
                <ReasonIcon name="shield" />
                <dt>Health and hygiene is the whole point</dt>
                <dd>Surgical disposables, personal hygiene and maternity care, not a side line in a general catalogue.</dd>
              </div>
              <div data-reveal="up">
                <ReasonIcon name="factory" />
                <dt>A parent company with manufacturing history</dt>
                <dd>{site.parent} brings more than 16 years of making and supplying products across India.</dd>
              </div>
              <div data-reveal="up">
                <ReasonIcon name="people" />
                <dt>Women making products for women</dt>
                <dd>A woman-headed company whose staff is almost entirely women, with experience in production.</dd>
              </div>
              <div data-reveal="up">
                <ReasonIcon name="layers" />
                <dt>Packs shaped around the procedure</dt>
                <dd>Send us your theatre&apos;s list and we will confirm contents, sizes and fabric for each pack.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section tone-mist">
        <div className="wrap quality-split">
          <div data-reveal="up">
            <h2>Quality starts with knowing the fabric</h2>
            <p className="lead">
              Our drape and gown specifications name the construction and weight of each nonwoven. Choose a code to see what is
              inside it.
            </p>
            {publishing.claimsVerified ? (
              <ul className="claims">
                {brochureClaims.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            ) : (
              <ReviewNote>
                the brochure&apos;s testing and certification statements are held back until current reports are supplied.
              </ReviewNote>
            )}
            <Link href="/quality/" className="text-link">
              Quality and manufacturing <ArrowIcon width={16} height={16} />
            </Link>
          </div>
          <div data-reveal="up">
            <LayerDiagram />
          </div>
        </div>
      </section>

      <section className="section tone-white story">
        <div className="wrap story-grid">
          <blockquote data-reveal="up">
            <p>{site.slogan}</p>
          </blockquote>
          <div className="story-art" data-reveal="up">
            <div data-parallax="0.05">
              <Photo src={cutout("belted-xl-pack")} alt="Women's Life Care XL maternity pads" sizes="(max-width: 960px) 85vw, 500px" />
            </div>
            <div data-parallax="0.12">
              <Photo src={cutout("napkin-290-pack")} alt="Women's Life Care heavy flow napkin pack" sizes="(max-width: 960px) 52vw, 300px" />
            </div>
          </div>
          <div className="story-text" data-reveal="up">
            <p>
              The feather in our mark and the words beside it, <em>{site.tagline}</em>, set the standard for the care range: soft where
              it touches, dependable when it matters, and made by people who have needed it themselves.
            </p>
            <Link href="/about/#brand" className="text-link">
              About the brand <ArrowIcon width={16} height={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
