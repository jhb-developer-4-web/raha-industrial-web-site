// Checks the exported site: `npm run build && npm test`.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve("out");
if (!existsSync(root)) {
  console.error("No ./out folder. Run `npm run build` first.");
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const pages = walk(root).filter((f) => f.endsWith("index.html") && !/[\\/](404|_not-found)[\\/]/.test(f));
const route = (file) => "/" + relative(root, file).replace(/\\/g, "/").replace(/index\.html$/, "");
const html = new Map(pages.map((f) => [route(f), readFileSync(f, "utf8")]));

const problems = [];
const fail = (page, message) => problems.push(`${page}  ${message}`);
const titles = new Map();
const descriptions = new Map();
let links = 0;
let images = 0;

// Statements that must not be published until the client verifies them (see src/content/site.ts).
const banned = [/dioxin/i, /chlorine/i, /lead[- ]free/i, /\bpH[- ](level|neutral|balanced)/i, /IS[- ]?5405/i, /ISO\s?9001/i, /Ministry of Textiles/i, /EO sterili/i, /\bsterile\b/i, /medical[- ]grade/i, /free from infection/i];

for (const [page, source] of html) {
  const markup = source.replace(/<script[\s\S]*?<\/script>/g, "");

  const title = markup.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = markup.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = markup.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const h1 = (markup.match(/<h1[\s>]/g) || []).length;
  if (!title) fail(page, "missing <title>");
  else if (titles.has(title)) fail(page, `title duplicates ${titles.get(title)}`);
  else titles.set(title, page);
  if (!description) fail(page, "missing meta description");
  else if (descriptions.has(description)) fail(page, `description duplicates ${descriptions.get(description)}`);
  else descriptions.set(description, page);
  if (!canonical) fail(page, "missing canonical");
  else if (new URL(canonical).pathname !== page) fail(page, `canonical points to ${canonical}`);
  if (h1 !== 1) fail(page, `expected one h1, found ${h1}`);
  if (!/<meta property="og:image"/.test(markup)) fail(page, "missing og:image");

  for (const [, body] of source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(body);
    } catch {
      fail(page, "invalid JSON-LD");
    }
  }

  for (const tag of markup.match(/<img\b[^>]*>/g) || []) {
    images++;
    const src = tag.match(/\ssrc="([^"]*)"/)?.[1];
    if (!/\salt="/.test(tag)) fail(page, `image without alt: ${src}`);
    if (!src || !existsSync(join(root, src))) fail(page, `broken image: ${src}`);
  }

  for (const [, set] of markup.matchAll(/<source\b[^>]*?\ssrcset="([^"]*)"/gi)) {
    for (const candidate of set.split(",")) {
      const file = candidate.trim().split(/\s+/)[0];
      if (!existsSync(join(root, file))) fail(page, `broken image in srcset: ${file}`);
    }
  }

  for (const [, href] of markup.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    links++;
    const url = href.replace(/&amp;/g, "&");
    if (url.startsWith("tel:")) {
      if (!/^tel:\+91\d{10}$/.test(url)) fail(page, `bad phone link ${url}`);
    } else if (url.startsWith("mailto:")) {
      if (!url.startsWith("mailto:womenslifecare@gmail.com")) fail(page, `unexpected email link ${url}`);
    } else if (url.startsWith("http")) {
      if (!/^https:\/\/(wa\.me\/919884344691|www\.google\.com\/maps)/.test(url)) fail(page, `unexpected external link ${url}`);
    } else if (!url) {
      fail(page, "empty link");
    } else {
      const target = new URL(url, `http://x${page}`);
      const dest = html.get(target.pathname);
      if (!dest) fail(page, `broken link ${url}`);
      else if (target.hash && !dest.includes(`id="${target.hash.slice(1)}"`)) fail(page, `missing anchor ${url}`);
    }
  }

  const text = markup.replace(/<[^>]+>/g, " ");
  const alts = [...markup.matchAll(/\salt="([^"]*)"/g)].map((m) => m[1]).join(" ");
  const meta = [...markup.matchAll(/<meta [^>]*content="([^"]*)"/g)].map((m) => m[1]).join(" ");
  for (const pattern of banned) if (pattern.test(`${text} ${alts} ${meta}`)) fail(page, `unverified claim published: ${pattern}`);
}

const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
const listed = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const page of html.keys()) if (!listed.includes(page)) fail(page, "not in sitemap.xml");
for (const page of listed) if (!html.has(page)) fail(page, "in sitemap.xml but not built");
for (const file of ["robots.txt", "llms.txt", "404.html", "og.jpg"]) if (!existsSync(join(root, file))) fail("/", `missing ${file}`);

console.log(`Checked ${html.size} pages, ${links} links, ${images} images.`);
if (problems.length) {
  console.error(`${problems.length} problem(s):\n${problems.join("\n")}`);
  process.exit(1);
}
console.log("All checks passed.");
