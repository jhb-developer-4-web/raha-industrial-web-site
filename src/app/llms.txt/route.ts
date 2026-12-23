import { categories, categoryPath, products } from "@/content/products";
import { fullAddress, site } from "@/content/site";

export const dynamic = "force-static";

/** A plain-text summary for AI search and answer engines. */
export function GET() {
  const lines = [
    `# ${site.brand}`,
    "",
    `> ${site.company} / ${site.associate} is a Chennai manufacturer of disposable surgical products, personal hygiene and maternity care products, sold under the ${site.brand} brand. Parent company: ${site.parent}.`,
    "",
    "## Products",
    ...categories.map((c) => {
      const names = products.filter((p) => p.category === c.slug).map((p) => p.name);
      return `- [${c.name}](${site.url}${categoryPath(c.slug)}): ${names.join(", ")}`;
    }),
    "",
    "## Contact",
    `- Address: ${fullAddress}`,
    `- Phone: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Enquiries: ${site.url}/contact/`,
    "",
    "Prices are quoted on enquiry; the website does not sell online.",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
