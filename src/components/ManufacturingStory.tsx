import Link from "next/link";
import { site } from "@/content/site";
import { ReviewNote } from "./Blocks";
import { ArrowIcon } from "./Icons";
import Photo from "./Photo";
import "./tailwind.css";

/*
 * The home page's second section, built to the client's reference design: the company's introduction on the left and a
 * three-picture composition on the right. Geometry is measured from that 1920px-wide reference.
 */

type Point = [number, number];

/** A four-cornered shape with rounded corners, as a path in 0..1 of its own bounding box (for any size of picture). */
function roundedQuad(points: Point[], radius: number) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const [w, h] = [Math.max(...xs) - x0, Math.max(...ys) - y0];
  const at = ([x, y]: Point) => `${((x - x0) / w).toFixed(4)} ${((y - y0) / h).toFixed(4)}`;
  const toward = ([ax, ay]: Point, [bx, by]: Point): Point => {
    const k = radius / Math.hypot(bx - ax, by - ay);
    return [ax + (bx - ax) * k, ay + (by - ay) * k];
  };
  const d = points.map((corner, i) => {
    const before = points[(i + 3) % 4];
    const after = points[(i + 1) % 4];
    return `${i === 0 ? "M" : "L"}${at(toward(corner, before))} Q${at(corner)} ${at(toward(corner, after))}`;
  });
  return { d: `${d.join(" ")} Z`, box: { x: x0, y: y0, w, h } };
}

/* The composition's own frame inside the reference. */
const FRAME = { x: 770, y: 92, w: 1062, h: 598 };

const pictures = [
  {
    id: "building",
    src: "legacy-building",
    // Illustration supplied by the client: worded so it does not claim to be a photograph of their premises.
    alt: "Illustration of a manufacturing building carrying the Women's Life Care name",
    shape: roundedQuad([[846, 204], [1547, 131], [1445, 631], [770, 682]], 46),
    drift: "0.012",
    delay: "",
  },
  {
    id: "worker",
    src: "legacy-worker",
    alt: "A woman in a cap and mask stitching blue fabric on a sewing machine",
    shape: roundedQuad([[1366, 96], [1737, 92], [1699, 366], [1326, 370]], 34),
    drift: "-0.016",
    delay: "delay-150",
  },
  {
    id: "fabric",
    src: "legacy-fabric",
    alt: "Gloved hands stacking folded blue surgical fabric on a production line",
    shape: roundedQuad([[1470, 402], [1832, 394], [1792, 660], [1431, 665]], 34),
    drift: "0.022",
    delay: "delay-300",
  },
];

const strengths = [
  { top: "16+ Years", bottom: "of Expertise", icon: "M3 21V11l6 3v-3l6 3V6h3v15z M7 17h2 M12 17h2" },
  { top: "99%", bottom: "Women Workforce", icon: "M12 11a3 3 0 100-6 3 3 0 000 6z M7 20c0-3.2 2-5 5-5s5 1.800 5 5 M5.5 11.500a2 2 0 100-4 M2.500 17c0-2.400 1.200-3.800 3.200-4 M18.500 11.500a2 2 0 100-4 M21.500 17c0-2.400-1.200-3.800-3.200-4" },
  { top: "Health & Hygiene", bottom: "Focused", icon: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4" },
];

const percent = (v: number) => `${(v * 100).toFixed(3)}%`;

export default function ManufacturingStory() {
  return (
    <section className="relative isolate overflow-hidden bg-white pt-(--section) pb-[calc(var(--section)+clamp(1.5rem,4vw,3.5rem))]">
      {/* one quiet mint shape at the left */}
      <span className="pointer-events-none absolute top-[18%] -left-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#e6f4f5]" aria-hidden="true" />

      <div className="wrap grid items-center gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-10 lg:grid-cols-[minmax(0,5.4fr)_minmax(0,8.2fr)]">
        <div data-reveal="up">
          <p className="mb-5 flex items-center gap-4 text-[0.8125rem] font-bold tracking-[0.2em] text-[#0a6a73] uppercase">
            <span className="h-px w-10 bg-[#0e7c86]" aria-hidden="true" />
            Our manufacturing legacy
          </p>
          <h2 className="mb-5 text-[clamp(1.875rem,2.5vw,2.75rem)] leading-[1.14] font-normal text-[#0f2a3d]">
            {/* the reference's line breaks, on wide screens only */}
            A Chennai manufacturer <br className="max-lg:hidden" />
            for the theatre, the ward <br className="max-lg:hidden" />
            and the days at home.
          </h2>
          <p className="max-w-[48ch] text-[1.0625rem] text-[#2d4356]">
            {site.company} makes disposable surgical products and personal care products under the {site.brand} brand.
          </p>

          <ul className="my-7 grid max-w-[34rem] grid-cols-3 divide-x divide-solid divide-y-0 divide-[#0e7c86]/55">
            {strengths.map((s) => (
              <li key={s.bottom} className="flex flex-col items-center px-1.5 text-center text-[0.8125rem] leading-snug font-bold text-[#0f2a3d] sm:px-3 sm:text-[0.9375rem]">
                <svg viewBox="0 0 24 24" className="mb-2.5 h-10 w-10 fill-none stroke-[#0f2a3d] stroke-[1.4] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true">
                  <path d={s.icon} />
                </svg>
                {s.top}
                <br />
                {s.bottom}
              </li>
            ))}
          </ul>

          <Link
            href="/about/"
            className="group inline-flex min-h-14 items-center gap-3 rounded-[10px] bg-[#0e7c86] px-9 font-bold text-white no-underline shadow-[0_16px_28px_-16px_rgba(15,42,61,0.85)] transition-[translate,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 hover:bg-[#0f2a3d] hover:text-white hover:shadow-[0_24px_34px_-16px_rgba(15,42,61,0.85)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#0e7c86]"
          >
            Read our story
            <ArrowIcon width={18} height={18} className="transition-[translate] duration-500 group-hover:translate-x-1.5" />
          </Link>

          <ReviewNote>
            the 16+ years (the brochure gives it for the parent company&apos;s electrical work), the 99% figure, and real photos
            to replace these pictures.
          </ReviewNote>
        </div>

        <div className="relative mx-auto w-full max-w-[52rem]" style={{ aspectRatio: `${FRAME.w} / ${FRAME.h}` }}>
          {/* champagne outline behind the pictures */}
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`${FRAME.x} ${FRAME.y} ${FRAME.w} ${FRAME.h}`} aria-hidden="true">
            <path d="M930 210C970 160 1040 140 1110 144L1668 188C1740 196 1794 250 1790 330L1766 600C1758 668 1700 700 1630 698L1060 668C990 662 930 640 905 600Z" fill="#e6f4f5" opacity="0.55" />
            <g fill="none" stroke="#0e7c86" strokeWidth="3">
              <path d="M985 196C1020 155 1075 140 1140 145L1370 163" />
              <path d="M1690 215C1760 245 1792 295 1786 360L1776 405" />
              <path d="M1100 660C1180 690 1260 697 1345 694C1400 690 1445 678 1470 655" />
            </g>
          </svg>

          {pictures.map((p) => (
            <div
              key={p.id}
              data-reveal="up"
              className={`absolute ${p.delay}`}
              style={{ left: percent((p.shape.box.x - FRAME.x) / FRAME.w), top: percent((p.shape.box.y - FRAME.y) / FRAME.h), width: percent(p.shape.box.w / FRAME.w), height: percent(p.shape.box.h / FRAME.h) }}
            >
              <div data-parallax={p.drift} className="h-full w-full">
                <div className="floaty h-full w-full drop-shadow-[0_18px_22px_rgba(15,42,61,0.22)]">
                <svg width="0" height="0" className="absolute" aria-hidden="true">
                  <clipPath id={`clip-${p.id}`} clipPathUnits="objectBoundingBox">
                    <path d={p.shape.d} />
                  </clipPath>
                </svg>
                <div className="relative h-full w-full" style={{ clipPath: `url(#clip-${p.id})` }}>
                  <Photo src={p.src} alt={p.alt} sizes="(max-width: 1024px) 70vw, 520px" className="block h-full w-full object-cover" />
                  {/* the thin white edge, drawn along the same shape (half of the stroke is clipped away) */}
                  <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
                    <path d={p.shape.d} fill="none" stroke="#fff" strokeWidth="9" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* a teal line and a mint wave that flow into the section below */}
      <svg className="pointer-events-none absolute inset-x-0 -bottom-px -z-10 h-[clamp(3rem,7vw,7rem)] w-full" viewBox="0 0 1920 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 62C320 150 620 150 960 96S1600 10 1920 70V160H0Z" fill="#0e7c86" />
        <path d="M0 78C320 166 620 166 960 112S1600 26 1920 86V160H0Z" fill="#e6f4f5" />
      </svg>
    </section>
  );
}
