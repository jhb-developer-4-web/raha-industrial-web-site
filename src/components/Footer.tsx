import Link from "next/link";
import { categories, categoryPath } from "@/content/products";
import { fullAddress, site, whatsappLink } from "@/content/site";
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import Photo from "./Photo";

export default function Footer() {
  return (
    <footer className="site-footer tone-forest">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Photo src="brand/logo" alt={`${site.brand}, ${site.tagline}`} sizes="190px" />
          <p>
            <strong>
              {site.company} / {site.associate}
            </strong>
          </p>
          <p>Disposable surgical products, personal hygiene and maternity care, from Chennai.</p>
        </div>

        <nav aria-label="Quick links">
          <h2>Quick links</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about/">About Us</Link></li>
            <li><Link href="/products/">Products</Link></li>
            <li><Link href="/quality/">Quality &amp; Manufacturing</Link></li>
            <li><Link href="/contact/">Contact Us</Link></li>
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h2>Products</h2>
          <ul>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={categoryPath(c.slug)}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Contact</h2>
          <address>
            <ul className="contact-list">
              <li>
                <PinIcon />
                <span>{fullAddress}</span>
              </li>
              <li>
                <PhoneIcon />
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <MailIcon />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <ChatIcon />
                <a href={whatsappLink("Hello, I have a product enquiry.")} target="_blank" rel="noopener">
                  Message us on WhatsApp
                </a>
              </li>
            </ul>
          </address>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>
          © {new Date().getFullYear()} {site.company}. All rights reserved.
        </p>
        <p>{site.slogan}</p>
      </div>
    </footer>
  );
}
