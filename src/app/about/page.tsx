import Link from "next/link";
import type { CSSProperties } from "react";
import { CtaBand, ReviewNote } from "@/components/Blocks";
import { familyLinks } from "@/components/HeroPodium";
import HeroVideo from "@/components/HeroVideo";
import { ArrowIcon } from "@/components/Icons";
import Photo, { cutout } from "@/components/Photo";
import { Breadcrumbs, pageMeta } from "@/components/Seo";
import { categoryPath } from "@/content/products";
import { publishing, site } from "@/content/site";
import "@/components/tailwind.css";
import "./about.css";

export const metadata = pageMeta(
  "About Us: Hygiene Manufacturer in Chennai",
  "The story of Raha Industrial & Health Care Products and the Women's Life Care brand: a woman-led health and hygiene manufacturer in Chennai.",
  "/about/",
);

const order = (n: number) => ({ "--n": n }) as CSSProperties;
/** Sets the tone variables a section's headings, text and links read. */
const tone = (vars: Record<string, string>) => vars as CSSProperties;

const label = "mb-3 flex items-center gap-3 text-[0.8125rem] font-bold tracking-[0.18em] uppercase";
const rule = <span className="h-px w-9 shrink-0 bg-[#0e7c86]" aria-hidden="true" />;
const grid = "wrap grid items-center gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-9";
const photo = "block h-full w-full object-cover";
const lift = "shadow-[0_28px_50px_-30px_rgba(15,42,61,0.65)]";

const focus = [
  {
    ...familyLinks[0],
    title: "Surgical disposables",
    text: "Gowns, drapes and procedure packs for general, orthopedic, cardiac and specialty surgery.",
    link: "Packs and drapes",
    image: "about-surgical",
    alt: "General surgical pack contents laid out: folded drapes, towels and gowns",
    fit: "object-contain bg-white",
  },
  {
    ...familyLinks[2],
    title: "Personal hygiene",
    text: "Sanitary napkins and panty liners under the Women's Life Care brand.",
    link: "Hygiene range",
    image: "about-hygiene",
    alt: "Women's Life Care sanitary napkin pack with a napkin",
    fit: "object-cover",
  },
  {
    ...familyLinks[1],
    title: "Maternity care",
    text: "Pads for after delivery, and labour and caesarean packs for the delivery itself.",
    link: "Maternity range",
    image: "about-maternity",
    alt: "Women's Life Care maternity pad pack with a belted pad",
    fit: "object-cover",
  },
];

/* The three fields the parent company works in. */
const fields = [
  { name: "Electrical", icon: "M13 2L5 13.5h5.5L10 22l8-11.5h-5.5z" },
  { name: "Electronics", icon: "M7 7h10v10H7z M10 10h4v4h-4z M9 3v4 M15 3v4 M9 17v4 M15 17v4 M3 9h4 M3 15h4 M17 9h4 M17 15h4" },
  { name: "Automobile", icon: "M4 16v-4l2-5.2A2 2 0 017.9 5.5h8.2a2 2 0 011.9 1.3L20 12v4z M4 12h16 M7 16v2.5 M17 16v2.5 M7.5 14h.01 M16.5 14h.01" },
];

export default function About() {
  return (
    <>
      <header className="video-head tone-forest relative isolate flex min-h-[clamp(24rem,56svh,32rem)] items-center overflow-hidden py-[clamp(1.5rem,4vw,3rem)]" style={tone({ "--bg": "#0f2a3d" })}>
        <HeroVideo base="/assets/videos/about-background" stillOnPhones />
        <div className="wrap">
          <Breadcrumbs trail={[{ name: "About Us", path: "/about/" }]} />
          <h1 className="about-rise mb-5 max-w-[17ch] text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.08] text-white">A company that understands the need it makes for.</h1>
          <span className="about-rise mb-5 block h-[3px] w-20 rounded-full bg-[#0e7c86]" style={order(1)} aria-hidden="true" />
          <p className="about-rise max-w-[56ch] text-[clamp(1rem,1.3vw,1.1875rem)] text-[#e6f4f5]" style={order(2)}>
            {site.company} / {site.associate} is a Chennai manufacturer of medical and surgical disposables, personal hygiene and
            maternity care products.
          </p>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#ffffff] py-(--section)">
        <div className={`${grid} lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]`}>
          <div data-reveal="up">
            <p className={`${label} text-[#0a6a73]`}>{rule}Our company</p>
            <h2 className="mb-5 text-[#0f2a3d]">Healthcare essentials, made with purpose.</h2>
            <p>
              Our work sits in two places where cleanliness cannot be negotiated. In hospitals, we supply single-use gowns, drapes,
              procedure packs and care kits. At home and in maternity wards, we make napkins, liners and maternity pads under the{" "}
              {site.brand} name.
            </p>
            <p>
              The common thread is a disposable textile that has to do its job once, completely, for someone who is often not in a
              position to check it.
            </p>
            <ReviewNote>the factory pictures on this page are illustrations. Please send real photographs of your unit and team.</ReviewNote>
          </div>
          <div className="relative pb-12 pl-[clamp(1rem,4vw,3.5rem)]">
            <svg className="absolute -top-5 -right-5 h-[70%] w-[70%] overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M20 2H84C94 2 98 8 98 18V80" fill="none" stroke="#0e7c86" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <div data-reveal="image" className={`relative aspect-[4/3] overflow-hidden rounded-[22px] ${lift}`}>
              <Photo src="why-manufacturing" alt="Women in blue gowns, caps and masks folding blue surgical drapes on a production line" sizes="(max-width: 1024px) 90vw, 640px" className={`${photo} object-[50%_70%]`} />
            </div>
            <div data-reveal="up" className="absolute bottom-0 left-0 w-[44%] delay-200">
              <div data-parallax="0.015" className={`aspect-[3/2] overflow-hidden rounded-2xl border-4 border-solid border-white ${lift}`}>
                <Photo src="about-fabric" alt="Gloved hands stacking folded blue surgical fabric on a production line" sizes="(max-width: 1024px) 42vw, 280px" className={photo} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#e6f4f5] py-(--section)">
        <div className={`${grid} lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]`}>
          <div className="relative pr-4 pb-4">
            <span className="absolute top-6 right-0 bottom-0 left-6 rounded-[22px] border border-solid border-[#0e7c86]/70" aria-hidden="true" />
            <div data-reveal="image" className={`relative aspect-[4/3] overflow-hidden rounded-[22px] ${lift}`}>
              <Photo src="about-worker" alt="A woman in a cap and mask stitching blue fabric on a sewing machine" sizes="(max-width: 1024px) 92vw, 680px" className={photo} />
            </div>
          </div>
          <div data-reveal="up">
            <p className={`${label} text-[#0a6a73]`}>{rule}Our story</p>
            <h2 className="mb-4">Led by purpose. Driven by women.</h2>
            <p className="mb-4 font-(family-name:--font-serif) text-[clamp(1.25rem,1.9vw,1.625rem)] leading-snug text-[#0f2a3d]">
              Headed by a woman entrepreneur, with a team that is 99% women.
            </p>
            <p>Our people bring experience in production and other areas.</p>
            <p>
              Knowing the difficulties women face, we decided to diversify and make products meant purely for the health and hygiene
              sector. The result was a new brand of disposable surgical and personal care products.
            </p>
            <div className="mt-6 flex items-center gap-5 border-0 border-t border-solid border-[#0e7c86]/45 pt-5">
              <strong className="font-(family-name:--font-serif) text-[clamp(3.25rem,6vw,4.75rem)] leading-none font-normal text-[#0e7c86]">99%</strong>
              <span className="max-w-[16ch] text-[1.0625rem] leading-snug font-bold text-[#0f2a3d]">of our team are women</span>
            </div>
            <ReviewNote>founder&apos;s name, year of founding, the 99% figure and any milestones you would like told here.</ReviewNote>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#ffffff] py-(--section)">
        <div className={`${grid} lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]`}>
          <div data-reveal="up">
            <p className={`${label} text-[#0a6a73]`}>{rule}Parent company</p>
            <h2 className="mb-5 text-[#0f2a3d]">{site.parent}</h2>
            <p>
              {site.parent} has more than 16 years of experience in electrical, electronics and automobile products. Its electronics
              products are sold across India under its established brand, {site.parentBrand}.
            </p>
            <p>That background in making and supplying products is what the health care business was built on.</p>
            <ReviewNote>
              the certification cited in the brochure for the parent company is out of date, so it is not shown. Please send any
              current certificate, and a photograph of the parent company.
            </ReviewNote>
          </div>
          <div data-reveal="up" className={`floaty relative isolate overflow-hidden rounded-[24px] bg-[#0f2a3d] p-[clamp(1.5rem,3.5vw,2.75rem)] text-[#ffffff] delay-150 ${lift}`}>
            {/* drawn circuit traces: a nod to electronics, not a picture of anything real */}
            <svg className="absolute -top-2 -right-2 -z-10 h-48 w-64 text-[#0e7c86] opacity-35" viewBox="0 0 260 190" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M260 24H190l-26 26H96 M260 62h-44l-22 22h-60l-18 18H70 M260 100h-30l-30 30h-52 M214 0v28l-24 24 M150 190v-34l22-22" />
              <g fill="currentColor" stroke="none">
                <circle cx="96" cy="50" r="4" />
                <circle cx="70" cy="102" r="4" />
                <circle cx="148" cy="130" r="4" />
                <circle cx="172" cy="134" r="4" />
              </g>
            </svg>
            <p className="m-0 font-(family-name:--font-serif) text-[clamp(4rem,8vw,6.5rem)] leading-none text-[#7fd0d6]">16+</p>
            <p className="mt-1 mb-6 max-w-[24ch] text-[1.0625rem] font-bold">years of experience in electrical, electronics and automobile products</p>
            <ul className="grid grid-cols-3 gap-3">
              {fields.map((f) => (
                <li key={f.name} className="flex flex-col items-center gap-2 rounded-2xl border border-solid border-[#0e7c86]/40 px-2 py-4 text-center text-[0.875rem] font-bold">
                  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-none stroke-[#7fd0d6] stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true">
                    <path d={f.icon} />
                  </svg>
                  {f.name}
                </li>
              ))}
            </ul>
            <p className="mt-5 mb-0 text-[0.9375rem] text-[#e6f4f5]">
              Established brand: <strong className="text-white">{site.parentBrand}</strong>, sold across India.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#e6f4f5] py-(--section)" id="brand">
        <div className={`${grid} lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]`}>
          <div data-reveal="up">
            <p className={`${label} text-[#0a6a73]`}>{rule}The {site.brand} brand</p>
            <h2 className="mb-5 text-[#0f2a3d]">Care that understands women.</h2>
            <p>
              The mark is a pair of feathers with the words <em>{site.tagline}</em>. The line that goes with it:
            </p>
            <p className="m-0 font-(family-name:--font-serif) text-[clamp(1.5rem,2.4vw,2rem)] leading-tight text-[#0a6a73]">{site.slogan}</p>
          </div>
          <div data-reveal="up" className="relative mx-auto aspect-[6/5] w-full max-w-[36rem] delay-150">
            <span className="absolute inset-[6%_8%] rounded-full bg-[#ffffff]" aria-hidden="true" />
            {[
              { src: "belted-xl-pack", alt: "Women's Life Care XL belted maternity pad pack", place: "top-[4%] left-[8%] w-[84%]", sizes: "(max-width: 1024px) 76vw, 480px" },
              { src: "napkin-290-pack", alt: "Women's Life Care heavy flow napkin pack", place: "bottom-0 left-0 w-[47%]", sizes: "(max-width: 1024px) 42vw, 270px" },
              { src: "liner-155-pack", alt: "Women's Life Care panty liner pack", place: "right-0 bottom-0 w-[47%]", sizes: "(max-width: 1024px) 42vw, 270px" },
            ].map((p, i) => (
              <div key={p.src} className={`about-float absolute drop-shadow-[0_18px_18px_rgba(15,42,61,0.28)] ${p.place}`} style={order(i)}>
                <Photo src={cutout(p.src)} alt={p.alt} sizes={p.sizes} className="block h-auto w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#ffffff] py-(--section)">
        <div className="wrap">
          <h2 className="mb-(--stack)" data-reveal="up">Our business focus</h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {focus.map((f, i) => (
              <li key={f.title} data-reveal="up" className={i === 1 ? "delay-100" : i === 2 ? "delay-200" : ""}>
                <article
                  className="floaty flex h-full flex-col overflow-hidden rounded-[20px] border border-solid border-[#0e7c86]/45 bg-[#ffffff] text-[#2d4356] transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_44px_-26px_rgba(0,0,0,0.7)]"
                  style={tone({ "--heading": "#0f2a3d", "--link": "#0a6a73" })}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <Photo src={f.image} alt={f.alt} sizes="(max-width: 767px) 92vw, 400px" className={`block h-full w-full ${f.fit}`} />
                  </div>
                  <div className="flex grow flex-col px-5 pb-5">
                    <span className="relative -mt-6 mb-3 grid h-12 w-12 place-items-center rounded-full border border-solid border-[#0e7c86] bg-[#0a6a73]" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-[#7fd0d6] stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]">
                        <path d={f.icon} />
                      </svg>
                    </span>
                    <h3 className="mb-2">{f.title}</h3>
                    <p className="mb-3 text-[0.9688rem]">{f.text}</p>
                    <Link href={categoryPath(f.slug)} className="text-link mt-auto">
                      {f.link} <ArrowIcon width={16} height={16} />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#e6f4f5] py-(--section)">
        <div className="wrap grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 md:grid-cols-2">
          {[
            ["Our mission", "To make dependable, thoughtfully designed disposables that help care teams work cleanly, and help women look after themselves with comfort and dignity."],
            ["Our vision", "To be a health and hygiene manufacturer that hospitals and families recognise for consistent quality and for genuinely understanding women's needs."],
          ].map(([title, text], i) => (
            <div key={title} data-reveal="up" className={`border-0 border-t-2 border-solid border-[#0e7c86] pt-5 ${i ? "delay-150" : ""}`}>
              <h2 className="mb-3 text-[clamp(1.625rem,2.4vw,2.125rem)] text-[#0f2a3d]">{title}</h2>
              <p className="max-w-[44ch] text-[1.125rem] text-[#2d4356]">{text}</p>
            </div>
          ))}
          {!publishing.missionApproved && (
            <p className="m-0 text-[0.875rem] text-[#4a6071] md:col-span-2">Proposed brand wording, awaiting the company&apos;s approval. Not an official statement.</p>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#ffffff] py-(--section)">
        <div className={`${grid} lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]`}>
          <div data-reveal="image" className={`aspect-[16/10] overflow-hidden rounded-[22px] ${lift}`}>
            <Photo src="about-theatre" alt="A theatre team placing a drape over a patient's leg" sizes="(max-width: 1024px) 92vw, 680px" className={photo} />
          </div>
          <div data-reveal="up">
            <p className={`${label} text-[#0a6a73]`}>{rule}Quality</p>
            <h2 className="mb-5 text-[#0f2a3d]">Our commitment to quality</h2>
            <p>
              A product of good quality starts with understanding the person who needs it. We would rather confirm a fabric, a size or
              a pack list with you before supplying it than have your team discover a mismatch in theatre.
            </p>
            <Link href="/quality/" className="text-link">
              How we approach quality <ArrowIcon width={16} height={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
