"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Smooth scrolling, scroll reveals and light parallax.
 * Content is visible by default: only elements still below the fold are ever hidden,
 * so nothing disappears without JavaScript or with reduced motion.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.13, anchors: true, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    if (reduced()) return;

    const waiting = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("rv-wait");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const el of waiting) {
      el.classList.add("rv-wait");
      observer.observe(el);
    }

    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const wide = window.matchMedia("(min-width: 900px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      for (const el of layers) {
        if (!wide.matches) {
          el.style.translate = "";
          continue;
        }
        const box = (el.parentElement ?? el).getBoundingClientRect();
        const fromCentre = box.top + box.height / 2 - window.innerHeight / 2;
        el.style.translate = `0 ${(fromCentre * -Number(el.dataset.parallax)).toFixed(1)}px`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    if (layers.length) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      observer.disconnect();
      for (const el of waiting) el.classList.remove("rv-wait");
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
