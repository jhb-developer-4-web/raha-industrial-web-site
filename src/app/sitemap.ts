import type { MetadataRoute } from "next";
import { categories, categoryPath, productPath, products } from "@/content/products";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/products/",
    "/quality/",
    "/contact/",
    ...categories.map((c) => categoryPath(c.slug)),
    ...products.filter((p) => p.featured).map(productPath),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
