import { CtaBand, ReviewNote } from "@/components/Blocks";
import LayerDiagram from "@/components/LayerDiagram";
import Photo from "@/components/Photo";
import { ProductVisual } from "@/components/ProductCard";
import HeroVideo from "@/components/HeroVideo";
import { Breadcrumbs, pageMeta } from "@/components/Seo";
import { brochureClaims, publishing } from "@/content/site";
import "@/components/tailwind.css";

export const metadata = pageMeta(
  "Quality, Fabrics and Pack Specification",
  "How Raha Industrial specifies disposable surgical textiles: SMS, SMMS and SSMMS nonwovens, laminated and absorbent layers, and what to send for a pack quote.",
  "/quality/",
);

const label = "mb-3 flex items-center gap-3 text-[0.8125rem] font-bold tracking-[0.18em] text-[#0a6a73] uppercase";
const rule = <span className="h-px w-9 shrink-0 bg-[#0e7c86]" aria-hidden="true" />;
const split = "wrap grid items-center gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-8 lg:grid-cols-2";
const lift = "shadow-[0_30px_54px_-34px_rgba(15,42,61,0.6)]";
const photo = "block h-full w-full object-cover";

const features = [
  { image: "p-labour-pack", fit: "scene" as const, title: "Collection pouches", text: "Delivery, caesarean and urology drapes gather fluid where it falls.", alt: "Labour drape with a fluid collecting pouch" },
  { image: "p-ophthalmic-drape", fit: "scene" as const, title: "Apertures and adhesive", text: "Openings and tape hold the drape edge close to the site.", alt: "Eye drape with aperture and adhesive edge" },
  { image: "p-reinforced-surgical-gown", fit: "object" as const, title: "Reinforcement and lamination", text: "A second layer or a laminated film where exposure is highest.", alt: "Folded reinforced surgical gown" },
];

const steps = [
  ["Send the procedure and the list", "Name the procedure, the items you use and the number of packs. An existing pack insert is ideal."],
  ["Agree fabric and sizes", "Confirm construction, GSM, drape dimensions and features such as pouches, tape or reinforcement."],
  ["Check a sample before ordering", "Ask whether a sample is available so theatre staff can open and handle it before you commit."],
];

export default function Quality() {
  return (
    <>
      <header className="video-head tone-forest relative isolate overflow-hidden py-[clamp(1.5rem,4vw,3.5rem)]">
        <HeroVideo base="/assets/videos/about-background" stillOnPhones />
        <div className={split}>
          <div>
            <Breadcrumbs trail={[{ name: "Quality & Manufacturing", path: "/quality/" }]} />
            <p className="mb-3 flex items-center gap-3 text-[0.8125rem] font-bold tracking-[0.18em] text-[#7fd0d6] uppercase">
              <span className="h-px w-9 shrink-0 bg-[#7fd0d6]" aria-hidden="true" />
              Made for the theatre
            </p>
            <h1 className="mb-5">Quality and manufacturing</h1>
            <p className="lead">
              For a disposable, quality is decided before it is opened: in the fabric chosen, how the pieces are put together and
              whether the pack matches what was asked for.
            </p>
          </div>
          <div className="relative pb-10 pl-[clamp(1rem,4vw,3rem)]">
            <div className={`aspect-[4/3] overflow-hidden rounded-[24px] ${lift}`}>
              <Photo src="why-manufacturing" alt="Women in blue gowns, caps and masks folding blue surgical drapes on a production line" sizes="(max-width: 1024px) 90vw, 620px" className={`${photo} object-[50%_70%]`} priority />
            </div>
            <div className={`floaty absolute bottom-0 left-0 aspect-[4/3] w-[40%] overflow-hidden rounded-[18px] border-4 border-solid border-white ${lift}`}>
              <Photo src="about-fabric" alt="Gloved hands stacking folded blue surgical fabric" sizes="260px" className={photo} />
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white py-(--section)">
        <div className={split}>
          <div data-reveal="up">
            <p className={label}>{rule}Nonwoven fabric</p>
            <h2 className="mb-5">The fabric behind the code</h2>
            <p>
              SMS, SMMS and SSMMS describe a nonwoven by its layers: S for spunbond, M for meltblown. More meltblown or spunbond
              layers change how the fabric feels and performs, so we name the construction and the weight in GSM (grams per square
              metre) for each component of a pack.
            </p>
            <p>
              For example, an orthopedic sheet may combine a 40 GSM nonwoven with 35 GSM SSMMS, and a trolley sheet may be a 60 GSM
              laminate.
            </p>
          </div>
          <div data-reveal="up" className="rounded-[24px] bg-[#e6f4f5] p-[clamp(1.25rem,3vw,2.25rem)]">
            <LayerDiagram />
          </div>
        </div>
      </section>

      <section className="bg-[#e6f4f5] py-(--section)">
        <div className="wrap">
          <h2 className="mb-(--stack)" data-reveal="up">
            Built into gowns and drapes
          </h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <li key={f.title} data-reveal="up">
                <figure className={`floaty group h-full overflow-hidden rounded-[18px] bg-white ${lift}`}>
                  <ProductVisual src={f.image} alt={f.alt} fit={f.fit} sizes="(max-width: 767px) 92vw, 410px" className="aspect-[4/3]" />
                  <figcaption className="px-5 py-4 text-[0.9688rem]">
                    <strong className="mb-1 block text-[1.125rem] text-[#0f2a3d]">{f.title}</strong>
                    {f.text}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-(--section)">
        <div className={split}>
          <div data-reveal="up" className="group">
            <ProductVisual src="p-general-surgical-pack" alt="General surgical pack contents laid out" fit="object" sizes="(max-width: 1024px) 92vw, 620px" className={`aspect-[4/3] rounded-[24px] ${lift}`} />
          </div>
          <div data-reveal="up">
            <p className={label}>{rule}Specifications</p>
            <h2 className="mb-5">Testing and standards</h2>
            {publishing.claimsVerified ? (
              <ul className="claims">
                {brochureClaims.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            ) : (
              <>
                <p>
                  Ask our team about test information and specifications for the product you are evaluating, and tell us which
                  standard your institution requires.
                </p>
                <ReviewNote>
                  the brochure&apos;s testing, material and standards statements stay unpublished until current test reports are
                  supplied. The list is in the project README.
                </ReviewNote>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#e6f4f5] py-(--section)">
        <div className={split}>
          <div data-reveal="up">
            <p className={label}>{rule}Production</p>
            <h2 className="mb-5">Manufacturing and production</h2>
            <p>
              Production is where most of our team works. The company&apos;s staff are almost all women, with experience in
              production, and the business draws on its parent company&apos;s years of manufacturing.
            </p>
            <p>The focus is narrow on purpose: disposable products for health and hygiene.</p>
            <ReviewNote>
              facility location, floor area, equipment, capacity, sterilisation method and any current licences or certificates, with
              photographs of your own unit (the production pictures shown are illustrations).
            </ReviewNote>
          </div>
          <div data-reveal="up" className={`aspect-[4/3] overflow-hidden rounded-[24px] delay-150 ${lift}`}>
            <Photo src="about-worker" alt="A woman in a cap and mask stitching blue fabric on a sewing machine" sizes="(max-width: 1024px) 92vw, 620px" className={photo} />
          </div>
        </div>
      </section>

      <section className="bg-white py-(--section)">
        <div className="wrap">
          <h2 className="mb-(--stack)" data-reveal="up">
            Getting a pack right first time
          </h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} data-reveal="up">
                <div className="floaty h-full rounded-[18px] border-0 border-t-4 border-solid border-[#0e7c86] bg-[#e6f4f5] px-6 py-5">
                  <span className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-[#0f2a3d] text-[1.125rem] font-extrabold text-white" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="mb-2">{title}</h3>
                  <p className="m-0">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Need a specification checked?" text="Send us what you use today and we will respond with what we can match." />
    </>
  );
}
