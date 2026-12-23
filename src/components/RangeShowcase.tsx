"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowIcon } from "./Icons";
import Photo from "./Photo";
import "./tailwind.css";

export type RangeItem = { href: string; name: string; text: string; cta: string; image: string; alt: string };

const EVERY = 3000;
const SWIPE = 45;

/**
 * Centre-focused, self-running showcase of the product families and products: one sharp banner, its neighbours tucked in behind
 * it. No arrows or dots. It stops while the pointer, a finger or keyboard focus is on it; swipe, click a side card or
 * use the arrow keys to move it by hand. All the banners are the same shape, so the cards are one size.
 */
export default function RangeShowcase({ items }: { items: RangeItem[] }) {
  const count = items.length;
  const [{ active, previous }, setPosition] = useState({ active: 0, previous: 0 });
  const [drag, setDrag] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  const show = useCallback((to: number) => setPosition((p) => ({ active: (to + count) % count, previous: p.active })), [count]);
  const step = useCallback((by: number) => setPosition((p) => ({ active: (p.active + by + count) % count, previous: p.active })), [count]);

  /** Places left or right of the centre; negative is to the left. */
  const offsetOf = (i: number, centre: number) => {
    const o = (i - centre + count) % count;
    return o > count / 2 ? o - count : o;
  };

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const running = inView && !hovered && !focused && !holding;
  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => !document.hidden && step(1), EVERY);
    return () => window.clearInterval(timer);
  }, [running, active, step]); // `active` restarts the wait after any manual move

  // keyboard users stay on the centre card as it changes
  useEffect(() => {
    if (!document.activeElement?.hasAttribute("data-card")) return;
    root.current?.querySelector<HTMLElement>('[data-card][data-offset="0"]')?.focus({ preventScroll: true });
  }, [active]);

  const release = () => {
    startX.current = null;
    setDrag(0);
    setHolding(false);
  };
  const down = (e: ReactPointerEvent) => {
    if (e.button !== 0) return;
    startX.current = e.clientX;
    swiped.current = false;
    setHolding(true);
  };
  const move = (e: ReactPointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (!swiped.current && Math.abs(dx) < 8) return;
    if (!swiped.current) e.currentTarget.setPointerCapture(e.pointerId); // only now, so a plain click still reaches the link
    swiped.current = true;
    setDrag(dx);
  };
  const up = (e: ReactPointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    release();
    if (swiped.current && Math.abs(dx) > SWIPE) step(dx < 0 ? 1 : -1);
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Product range"
      className="relative [container-type:inline-size]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        data-stage
        className="relative -my-4 h-[calc(var(--w)*897/1754+5rem)] touch-pan-y select-none overflow-hidden [--mid:50%] [--step:calc(var(--w)*0.42)] [--w:min(58cqw,54rem)] max-[1024px]:[--w:66cqw] max-[700px]:[--mid:45%] max-[700px]:[--step:calc(var(--w)*0.3)] max-[700px]:[--w:80cqw]"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={release}
        onClickCapture={(e) => {
          if (!swiped.current) return;
          e.preventDefault();
          e.stopPropagation();
          swiped.current = false;
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        {items.map((item, i) => {
          const offset = offsetOf(i, active);
          const centre = offset === 0;
          const near = Math.abs(offset) === 1;
          // the one card that wraps round from one end to the other does so unseen, without sliding across the stage
          const wraps = Math.abs(offset - offsetOf(i, previous)) > 2;
          return (
            <div
              key={item.href}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${item.name}`}
              aria-hidden={!centre}
              inert={!centre && !near}
              className={`absolute top-1/2 left-(--mid) aspect-[1754/897] w-(--w) ${drag || wraps ? "" : "transition-[transform,opacity,filter] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"} ${centre ? "z-30" : near ? "z-20 opacity-70 blur-[3px] hover:opacity-90" : "pointer-events-none z-10 opacity-0"}`}
              style={{
                transform: `translate(-50%, -50%) translateX(calc(${Math.max(-1.5, Math.min(1.5, offset))} * var(--step) + ${drag}px)) scale(${centre ? 1 : near ? 0.82 : 0.68})`,
              }}
            >
              <Link
                href={item.href}
                data-card
                data-offset={offset}
                draggable={false}
                tabIndex={centre ? 0 : -1}
                aria-label={`${item.name}: explore the range`}
                className={`group block h-full w-full overflow-hidden rounded-2xl bg-[#e6f4f5] ring-1 ring-[#0f2a3d]/10 transition-shadow duration-700 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#0e7c86] `}
                style={{ boxShadow: centre ? "0 0 0 2px #0e7c86, 0 24px 42px -22px rgb(15 42 61 / 0.5)" : "0 14px 28px -18px rgb(15 42 61 / 0.4)" }}
                onClick={(e) => {
                  if (centre) return;
                  e.preventDefault(); // a side card comes to the centre first
                  show(i);
                }}
              >
                {/* only the cards in or next to view carry a picture, so fourteen banners are not all downloaded at once */}
                {Math.abs(offset) <= 2 && (
                <Photo
                  src={item.image}
                  alt={item.alt}
                  sizes="(max-width: 700px) 85vw, 880px"
                  className="pointer-events-none block h-full w-full object-cover transition-[scale] duration-700 group-hover:scale-[1.02]"
                />
                )}
              </Link>
            </div>
          );
        })}
      </div>

      {/* The banners carry their own titles, so on wide screens only the link shows; phones also get the words as text. */}
      <div className="mx-auto grid max-w-[34rem] px-5 text-center" aria-live={running ? "off" : "polite"}>
        {items.map((item, i) => (
          <div
            key={item.href}
            data-caption
            className={`[grid-area:1/1] transition-[opacity,visibility] duration-500 ${i === active ? "visible opacity-100" : "invisible opacity-0"}`}
          >
            <h3 className="sr-only m-0 font-(family-name:--font-serif) text-[1.375rem] font-normal tracking-normal text-[#0f2a3d] max-[700px]:not-sr-only">{item.name}</h3>
            <p className="sr-only m-0 text-[0.9375rem] leading-normal text-[#2d4356] max-[700px]:not-sr-only">{item.text}</p>
            <Link href={item.href} className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-bold text-[#0a6a73] underline-offset-4 hover:underline">
              {item.cta} <ArrowIcon width={16} height={16} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
