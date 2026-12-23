"use client";

import { useState } from "react";
import Photo from "./Photo";
import { STUDIO } from "./ProductCard";
import "./tailwind.css";

export type GalleryImage = { src: string; alt: string; fit: "object" | "scene" | "plain"; label: string };

/** The product's main picture, with its other pictures as thumbnails underneath. Nothing is cropped. */
export default function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [at, setAt] = useState(0);
  const shown = images[at];
  return (
    <div>
      <div className={`relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-[0_34px_60px_-40px_rgba(15,42,61,0.75)] ${shown.fit === "object" ? STUDIO : shown.fit === "plain" ? "bg-white" : "bg-[#e6f4f5]"}`}>
        {images.map((image, i) => (
          <div key={image.src} className={`absolute inset-0 transition-opacity duration-500 ${i === at ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={i !== at}>
            <Photo
              src={image.src}
              alt={image.alt}
              sizes="(max-width: 1024px) 92vw, 700px"
              priority={i === 0}
              className={`h-full w-full ${image.fit === "object" ? "object-contain p-[4%] mix-blend-multiply" : image.fit === "plain" ? "object-contain p-[5%]" : "object-cover"}`}
            />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-3">
          {images.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setAt(i)}
                aria-pressed={i === at}
                aria-label={`Show ${image.label.toLowerCase()}`}
                className={`block w-24 cursor-pointer overflow-hidden rounded-xl border-2 border-solid bg-white p-0 transition-colors sm:w-28 ${i === at ? "border-[#0e7c86]" : "border-transparent hover:border-[#0e7c86]/50"}`}
              >
                <span className="relative block aspect-[4/3]">
                  <Photo src={image.src} alt="" sizes="112px" className={`absolute inset-0 h-full w-full ${image.fit === "scene" ? "object-cover" : "object-contain p-1"}`} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
