import Link from "next/link";
import type { CSSProperties } from "react";
import { categoryPath, type CategorySlug } from "@/content/products";
import Photo from "./Photo";

/** The client's podium photograph with its white backdrop made transparent, and a floating pill for each product family on its base. */
export const familyLinks: { slug: CategorySlug; label: string; icon: string }[] = [
  // shield with a medical cross
  { slug: "surgical-packs-drapes", label: "Surgical Solutions", icon: "M12 2.8l7.4 2.8v5.6c0 4.8-3 8.2-7.4 10-4.4-1.8-7.4-5.2-7.4-10V5.6z M12 8.4v6.4 M8.8 11.6h6.4" },
  // mother carrying a child, with a heart
  { slug: "maternity-care", label: "Maternity Care", icon: "M11 6.8a2.2 2.2 0 100-4.4 2.2 2.2 0 000 4.4z M8.6 21.5v-5.2c-1.6-1-2.1-3-1.4-4.8.7-1.8 2-2.8 3.6-2.8 2 0 2.7 1.6 3.6 3.2 1.3 1 2.6 2.2 2.6 4.1 0 2.1-1.7 3.2-3.8 3.2h-.9v2.3 M12.6 15.9c-1.1-.7-1.7-1.4-1.7-2.2a.95.95 0 011.7-.55.95.95 0 011.7.55c0 .8-.6 1.5-1.7 2.2z" },
  // a drop with a soft highlight
  { slug: "personal-hygiene", label: "Hygiene Products", icon: "M12 2.8c3.6 4.3 6.2 7.7 6.2 11.2a6.2 6.2 0 01-12.4 0c0-3.5 2.6-6.9 6.2-11.2z M9 14.4a3.2 3.2 0 002.9 2.9" },
];

export default function HeroPodium() {
  return (
    <div className="podium">
      <div className="podium-art">
        <Photo
          src="hero-podium"
          alt="Surgical gown with folded drapes, gloves, gauze, bandage rolls, a sanitary pad and Women's Life Care packs on a marble podium"
          sizes="(max-width: 960px) 100vw, 800px"
          priority
        />
      </div>
      <nav className="podium-links" aria-label="Product families">
        {familyLinks.map((l, i) => (
          // the wrapper floats; the link itself lifts on hover, so the two movements never fight
          <span key={l.slug} className="podium-float" style={{ "--i": i } as CSSProperties}>
            <Link href={categoryPath(l.slug)} className="podium-link">
              <span className="podium-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d={l.icon} />
                </svg>
              </span>
              {l.label}
            </Link>
          </span>
        ))}
      </nav>
    </div>
  );
}
