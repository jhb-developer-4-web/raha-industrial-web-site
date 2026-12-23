import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <header className="page-head not-found tone-mist">
      <div className="wrap">
        <h1>That page is not here</h1>
        <p className="lead">The link may be old or mistyped. The product catalogue is a good place to carry on.</p>
        <div className="actions">
          <Link href="/products/" className="btn btn-primary">
            Browse products
          </Link>
          <Link href="/" className="btn btn-line">
            Go to the home page
          </Link>
        </div>
      </div>
    </header>
  );
}
