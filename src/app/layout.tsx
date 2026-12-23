import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { JsonLd } from "@/components/Seo";
import { site } from "@/content/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} | Surgical Disposables, Hygiene & Maternity Products, Chennai`,
    template: `%s | ${site.brand}`,
  },
  applicationName: site.brand,
};

export const viewport: Viewport = { themeColor: "#0f2a3d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${site.url}/#organization`,
            name: site.company,
            alternateName: [site.brand, site.associate],
            url: `${site.url}/`,
            logo: `${site.url}/assets/brand/womens-life-care-logo.png`,
            email: site.email,
            telephone: site.phone.replace(/\s/g, ""),
            slogan: site.slogan,
            brand: { "@type": "Brand", name: site.brand },
            address: {
              "@type": "PostalAddress",
              streetAddress: `${site.address.street}, ${site.address.locality}`,
              addressLocality: site.address.city,
              postalCode: site.address.postalCode,
              addressRegion: site.address.region,
              addressCountry: "IN",
            },
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              telephone: site.phone.replace(/\s/g, ""),
              email: site.email,
              areaServed: "IN",
              availableLanguage: "English",
            },
          }}
        />
      </body>
    </html>
  );
}
