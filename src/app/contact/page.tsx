import { ReviewNote } from "@/components/Blocks";
import Photo from "@/components/Photo";
import EnquiryForm from "@/components/EnquiryForm";
import { ArrowIcon, ChatIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { Breadcrumbs, JsonLd, pageMeta } from "@/components/Seo";
import { mapEmbed, mapQuery, site, whatsappLink } from "@/content/site";
import "@/components/tailwind.css";

export const metadata = pageMeta(
  "Contact Us: Surgical and Hygiene Enquiries",
  "Contact Raha Industrial & Health Care Products in Injambakkam, Chennai by phone, WhatsApp, email or enquiry form.",
  "/contact/",
);

const faqs = [
  {
    q: "What does Raha Industrial & Health Care Products make?",
    a: "Disposable surgical gowns, surgical drapes and procedure packs, dressing and dialysis kits, sanitary napkins, panty liners and maternity pads. The care range is sold under the Women's Life Care brand.",
  },
  {
    q: "Can a surgical pack be adjusted for our procedures?",
    a: "Yes, enquire with your pack list. We confirm the contents, drape sizes and fabric weight we can supply before you order.",
  },
  {
    q: "How do I get a price?",
    a: "Prices are not listed online. Send the product name, quantity and delivery location by the form, WhatsApp, phone or email.",
  },
  {
    q: "Where is the company based?",
    a: "In Injambakkam, Chennai 600115, Tamil Nadu, India.",
  },
];

const strengths = [
  { top: "Quality", bottom: "Assured", icon: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4" },
  { top: "In-house", bottom: "Manufacturing", icon: "M3 21V11l6 3v-3l6 3V6h3v15z M7 17h2 M12 17h2" },
  { top: "Hygiene", bottom: "Focused", icon: "M5 19c0-8 5-13 15-14 0 9-5 14-13 13.5 M5 19c2-4 5-7 9-9" },
];

/** The soft teal waves along the foot of a section. */
function Waves() {
  return (
    <svg className="pointer-events-none absolute inset-x-0 -bottom-px h-[clamp(2.5rem,6vw,6rem)] w-full" viewBox="0 0 1920 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 20C260 90 520 100 820 62S1500 10 1920 66V120H0Z" fill="#cdeaee" />
      <path d="M0 64C300 124 640 118 960 90S1620 52 1920 20V120H0Z" fill="#0e7c86" opacity="0.82" />
      <path d="M0 96C340 130 720 126 1080 108S1700 80 1920 92V120H0Z" fill="#ffffff" />
    </svg>
  );
}

const card = "floaty group flex h-full flex-col gap-3 rounded-[18px] bg-white p-5 text-[#2d4356] no-underline shadow-[0_26px_46px_-32px_rgba(15,42,61,0.6)] ring-1 ring-[#0f2a3d]/8 transition-[translate] duration-500 hover:-translate-y-1";
const badge = "grid h-12 w-12 place-items-center rounded-full bg-[#0e7c86] text-white [&_svg]:h-5 [&_svg]:w-5";

export default function Contact() {
  const methods = [
    { title: "Call us", detail: site.phone, href: site.phoneHref, icon: <PhoneIcon />, external: false },
    { title: "WhatsApp", detail: "Chat with our team", href: whatsappLink("Hello, I have a product enquiry."), icon: <ChatIcon />, external: true },
    { title: "Email", detail: site.email, href: `mailto:${site.email}`, icon: <MailIcon />, external: false },
    { title: "Visit", detail: `${site.address.locality}, ${site.address.city} - ${site.address.postalCode}`, href: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`, icon: <PinIcon />, external: true },
  ];
  return (
    <>
      <header className="relative isolate overflow-hidden bg-[#f2fafb] lg:flex lg:min-h-[clamp(30rem,41vw,38rem)] lg:items-center">
        <div className="wrap w-full pt-[clamp(1.5rem,4vw,3rem)] pb-6 lg:pb-[clamp(5rem,8vw,7rem)]">
          <div className="max-w-[34rem]">
            <Breadcrumbs trail={[{ name: "Contact Us", path: "/contact/" }]} />
            <p className="mb-3 flex items-center gap-3 text-[0.8125rem] font-bold tracking-[0.18em] text-[#0a6a73] uppercase">
              <span className="h-[2px] w-9 shrink-0 bg-[#0e7c86]" aria-hidden="true" />
              Enquiries and quotations
            </p>
            <h1 className="mb-5">Talk to our team</h1>
            <p className="lead">Product questions, pack lists and quotations. Call, message or write, whichever suits you.</p>
            <a href="#enquiry" className="btn btn-primary mt-1">
              Send an enquiry <ArrowIcon width={16} height={16} />
            </a>
          </div>
        </div>
        {/* the photograph fills the right side and fades into the pale background behind the words */}
        <div className="relative aspect-[4/3] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,#f2fafb_0,rgb(242_250_251/0)_18%)] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-[64%] lg:after:bg-[linear-gradient(90deg,#f2fafb_0,rgb(242_250_251/0)_34%)]">
          <Photo src="contact-hero" alt="A woman in a surgical cap, mask and gown in an operating theatre" sizes="(max-width: 1024px) 100vw, 64vw" className="block h-full w-full object-cover object-[55%_18%]" priority />
        </div>
        <Waves />
      </header>

      <section className="bg-white py-(--section-compact)" aria-label="Ways to reach us">
        <ul className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((m) => (
            <li key={m.title}>
              <a href={m.href} className={card} {...(m.external ? { target: "_blank", rel: "noopener" } : {})}>
                <span className={badge} aria-hidden="true">
                  {m.icon}
                </span>
                <span>
                  <strong className="block text-[1.0625rem] text-[#0f2a3d]">{m.title}</strong>
                  <span className="text-[0.9375rem] [overflow-wrap:anywhere]">{m.detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate overflow-hidden bg-[#f2fafb] pt-(--section) pb-[calc(var(--section)+2.5rem)]">
        <div className="wrap grid items-start gap-x-[clamp(2rem,4vw,4rem)] gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="contact-details" data-reveal="up">
            <div className="floaty mb-7 aspect-[811/383] overflow-hidden rounded-[28px] shadow-[0_30px_54px_-34px_rgba(15,42,61,0.6)]">
              <Photo src="contact-building" alt="Illustration of a building carrying the Women's Life Care name, with a garden and driveway" sizes="(max-width: 1024px) 92vw, 620px" className="block h-full w-full object-cover" />
            </div>
            <h2 className="mb-1 text-[clamp(1.625rem,2.4vw,2.125rem)]">{site.company}</h2>
            <p className="mb-3 text-[1.0625rem] font-semibold text-[#4a6071]">{site.associate}</p>
            <span className="mb-5 block h-[3px] w-16 rounded-full bg-[#0e7c86]" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-5">
              <address className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e6f4f5] text-[#0e7c86]" aria-hidden="true">
                  <PinIcon width={20} height={20} />
                </span>
                <span className="text-[0.875rem] leading-relaxed">
                  {site.address.street},<br />
                  {site.address.locality}, {site.address.city} - {site.address.postalCode},<br />
                  {site.address.region}, {site.address.country}
                </span>
              </address>
              <ul className="flex divide-x divide-y-0 divide-solid divide-[#0f2a3d]/12">
                {strengths.map((x) => (
                  <li key={x.top} className="flex flex-col items-center px-2 text-center text-[0.75rem] leading-snug font-bold text-[#0f2a3d]">
                    <span className="mb-2 grid h-12 w-12 place-items-center rounded-[14px] bg-[#e6f4f5]" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-[#0f2a3d] stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]">
                        <path d={x.icon} />
                      </svg>
                    </span>
                    {x.top}
                    <br />
                    {x.bottom}
                  </li>
                ))}
              </ul>
            </div>
            <ReviewNote>
              the phone number, WhatsApp, email, address and website domain; the &quot;Quality assured&quot; and &quot;In-house
              manufacturing&quot; wording; and a real photograph of your building to replace this picture.
            </ReviewNote>
          </div>

          <div id="enquiry" className="enquiry rounded-[28px] bg-white p-[clamp(1.25rem,3vw,2.5rem)] shadow-[0_40px_70px_-44px_rgba(15,42,61,0.6)]">
            <h2 className="mb-2 text-[clamp(1.75rem,2.8vw,2.375rem)]">Send an enquiry</h2>
            <span className="mb-4 block h-[3px] w-20 rounded-full bg-[#0e7c86]" aria-hidden="true" />
            <p className="mb-5 text-[0.9688rem] text-[#4a6071]">
              Product questions, pack lists and quotations. Fill in the details below, then send them by WhatsApp or email.
            </p>
            <EnquiryForm />
          </div>
        </div>
        <Waves />
      </section>

      <section className="map tone-white" aria-label="Location map">
        <iframe
          title={`Map showing ${site.company} in ${site.address.locality}, Chennai`}
          src={mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="wrap map-caption">
          <span>Map shows the {site.address.locality} area.</span>
          <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} className="text-link" target="_blank" rel="noopener">
            Open in Google Maps <ArrowIcon width={16} height={16} />
          </a>
        </div>
      </section>

      <section className="bg-white py-(--section)">
        <div className="wrap grid items-start gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div data-reveal="up">
            <h2 className="mb-5">Common questions</h2>
            <div className="aspect-[4/3] overflow-hidden rounded-[24px] shadow-[0_30px_54px_-36px_rgba(15,42,61,0.6)]">
              <Photo src="p-dressing-kit" alt="Dressing set on a blue drape" sizes="(max-width: 1024px) 92vw, 520px" className="block h-full w-full object-cover" />
            </div>
          </div>
          <div className="faq" data-reveal="up">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
