"use client";

import { useEffect, useRef, useState } from "react";

const PHONE = "(max-width: 700px)";

/**
 * The hero's moving background. A still is part of the page from the start; the video is requested only
 * after that, fades in once it is really playing, and is never loaded when the visitor has asked for
 * reduced motion or data saving, or is on a 2G connection. If autoplay is refused, the still simply stays.
 * `stillOnPhones` keeps phones on the still altogether.
 */
export default function HeroVideo({ base: BASE = "/assets/videos/hero-background", stillOnPhones = false }: { base?: string; stillOnPhones?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (!video || reduced.matches || net?.saveData || net?.effectiveType?.endsWith("2g")) return;
    if (stillOnPhones && window.matchMedia(PHONE).matches) return;

    const play = () => void video.play().catch(() => {});
    video.muted = true; // autoplay needs it, and React does not always set the attribute
    // Fetch the video only once the page itself has finished loading.
    const start = () => {
      video.src = `${BASE}${window.matchMedia(PHONE).matches ? "-mobile" : ""}.mp4`;
      play();
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    // Do not decode video nobody can see.
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (video.src && !pausedByVisitor.current && !reduced.matches) play();
    });
    watch.observe(video);
    const stop = () => reduced.matches && video.pause();
    reduced.addEventListener("change", stop);
    return () => {
      window.removeEventListener("load", start);
      watch.disconnect();
      reduced.removeEventListener("change", stop);
    };
  }, [BASE, stillOnPhones]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    pausedByVisitor.current = !video.paused;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <picture>
          <source media={PHONE} type="image/avif" srcSet={`${BASE}-mobile.avif`} />
          <source media={PHONE} type="image/webp" srcSet={`${BASE}-mobile.webp`} />
          <source type="image/avif" srcSet={`${BASE}.avif`} />
          <img src={`${BASE}.webp`} alt="" width={1920} height={1080} fetchPriority="high" decoding="async" />
        </picture>
        <video
          ref={ref}
          className={started ? "is-live" : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => {
            setStarted(true);
            setPaused(false);
          }}
          onPause={() => setPaused(true)}
        />
      </div>
      {started && (
        <button type="button" className="hero-toggle" onClick={toggle} aria-label={paused ? "Play background video" : "Pause background video"}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M8 5.5v13l11-6.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </button>
      )}
    </>
  );
}
