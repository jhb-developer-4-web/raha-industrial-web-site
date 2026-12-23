import Link from "next/link";
import { enquiryPath } from "@/content/products";
import { publishing } from "@/content/site";
import { ArrowIcon } from "./Icons";

export function ReviewNote({ children }: { children: React.ReactNode }) {
  if (!publishing.showReviewNotes) return null;
  return (
    <p className="review-note">
      <strong>To be confirmed:</strong> {children}
    </p>
  );
}

export function CtaBand({
  title = "Looking for reliable healthcare and hygiene product solutions?",
  text = "Tell us the product, the quantity and where it needs to go. We will take it from there.",
  product,
}: {
  title?: string;
  text?: string;
  product?: string;
}) {
  return (
    <section className="cta-band tone-botanical fx-waves to-forest">
      <div className="wrap cta-inner" data-reveal="up">
        <h2>{title}</h2>
        <div>
          <p>{text}</p>
          <div className="actions">
            <Link href={enquiryPath(product)} className="btn btn-primary">
              Send an enquiry
            </Link>
            <Link href="/contact/" className="btn btn-line">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
