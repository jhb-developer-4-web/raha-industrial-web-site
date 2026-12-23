# Women's Life Care website

Corporate product showcase and enquiry site for Raha Industrial & Health Care Products / Amaze Associate, Chennai.
Next.js 16 + TypeScript, exported as plain static files.

## Run it

```bash
npm install
npm run dev        # local development, http://localhost:3000
npm run images     # rebuilds public/assets from image-sources/masters (only after changing a picture)
npm run video      # rebuilds the homepage video from image-sources/video/hero-source.mp4 (needs ffmpeg)
npm run build      # writes the finished site to ./out
npm run preview    # serves ./out at http://localhost:4173
npm test           # checks links, images, anchors, SEO tags and unpublished claims in ./out
npm run typecheck
```

To publish, upload the contents of `out/` to any web host. Nothing has been deployed and no DNS has been touched.

## Before going live

1. In `src/content/site.ts` set `showReviewNotes: false` (hides the dashed "To be confirmed" notes).
2. Set `missionApproved: true` once the mission and vision wording is approved.
3. Set `claimsVerified: true` only when current test reports support the statements listed below,
   after editing `brochureClaims` to match them. Then relax the matching patterns in `scripts/check-site.mjs`.
4. Copy `.env.example` to `.env.local` and confirm `NEXT_PUBLIC_SITE_URL`. Rebuild.

## Enquiry form: integration needed for direct delivery

There is no backend. By default the form validates the input, then opens WhatsApp or the visitor's email app with
the message filled in; it never says the message was sent. For in-page submission, set
`NEXT_PUBLIC_FORM_ENDPOINT` to a service that accepts a JSON POST (Formspree, Web3Forms, Google Apps Script or
your own API) and rebuild. Add a privacy notice if you do, since the site will then be collecting personal data.

## Information needed from the client

- Official domain (`www.womenslifecare.in` is printed in the brochure).
- Current phone, email and address; whether 98843 44691 is on WhatsApp.
- Spelling: the brochure says "Injampakkam", the brief and this site say "Injambakkam".
- Exact map pin (the embedded map shows the neighbourhood).
- A vector or high-resolution logo (the brochure only contains a 300 px bitmap).
- Original product photographs (see "Pictures to replace first" below), including a pack shot for XXL belted pads
  (the brochure repeats the bikini pack there).
- Photos and facts about the production unit: location, equipment, capacity, sterilisation method, licences.
- Current licences and certificates (for example any CDSCO or BIS registration that applies).
- Founder's name, year of founding, current figure for the parent company's years of experience.
- Approval of mission and vision wording.
- Pack sizes, drape sizes and fabric weights you are happy to publish.

## Brochure statements that need verification

Held back from the site (`brochureClaims` in `src/content/site.ts`):

| Statement | Note |
| --- | --- |
| pH level neutral | Needs a current test report |
| Dioxin free, chlorine free, lead free | Needs a current test report |
| As per IS 5405-1980 | The 1980 edition is withdrawn. The standard was revised in 2019 and BIS lists later editions; confirm which one applies |
| Tested and certified by the Ministry of Textiles | Needs the actual report; do not imply government endorsement |
| Wound care products are EO sterilised | A sterility claim; needs validation records |
| Parent company is ISO 9001:2008 certified | All 9001:2008 certificates expired in September 2018 |

Shown on the site as the brochure states them; please confirm: parent company's "more than 16 years",
"99% of staff are women", woman-headed company, parent brand "Indel" sold across India.

**Packaging text.** The XXL packs (printed "Chlorine / Dioxin free", "pH balanced", "Free from infection") and
the XXXL boxes ("Medical grade", "Tested" seal, ISI wording) are deliberately not shown; the site uses photos of
the pads instead. The XL pack is shown and says "With gel technology". Send substantiation if you want the other
packs shown.

**Slogan.** The brochure prints "Health & Cheerfulness Makes you More Beautiful"; the XL pack prints "Make You
Beautiful". Confirm the official line.

## Images

The only source is the company brochure, whose pages are flat 2188 x 1653 scans. Single products are therefore
just 383 to 1142 px wide. They were enlarged with Real-ESRGAN (open-source AI upscaling, run locally) so edges
and texture hold up on sharp screens. **This does not add real detail, and these are not true 4K photographs.**
Where a picture has printed lettering (napkin packs, XL maternity pack, logo), most of a plain enlargement is
blended back in, because the AI redraws small print; check it against a real pack. Packaging small print is not
legible at the source resolution.

- `image-sources/originals/` the untouched brochure crops
- `image-sources/masters/` the enlarged files the site is built from
- `public/assets/` generated AVIF and WebP copies at several widths; do not edit by hand

**To replace a picture:** save the new photo in `image-sources/masters/` under the same name (for example
`gown-reinforced.jpg`), delete the old `.webp` of that name, then run `npm run images` and `npm run build`.
The names are the keys in `src/content/images.json`. Hero cut-outs live in `masters/cutout/` and need a
transparent background.

When you host the site, let browsers cache `/assets/` for a week or more (the local preview does this).

### Pictures to replace first

| Picture | Width in brochure |
| --- | --- |
| Reinforced surgical gown | 391 px |
| Sanitary napkin and panty liner packs | about 430 px |
| Labour delivery mat (also dim) | 483 px |
| XXL bikini and XXL belted pads | about 530 to 640 px |
| XL belted maternity pack | 568 px |
| Disposable scrub suit (soft) | 535 px |
| Logo (vector file: SVG, AI or PDF) | 300 px |

Suggested shot: plain light background, soft even light, at least 2400 px on the long side. There are also no
photographs of your production unit or quality checks, so the site shows none.

## Homepage video

`image-sources/video/hero-source.mp4` (a copy of the supplied 5-second, 1080p clip) is turned into
`public/assets/videos/` by `npm run video`: it plays forwards then backwards so the loop has no jump, sound is
removed, and phones get a narrower crop (about 0.6 MB against 2 MB). A still frame shows before playback, and
instead of it with reduced motion, data saving, a 2G connection, blocked autoplay or no JavaScript. The pause
button is hidden until reached with the keyboard. The colour grade over it is in `globals.css` (`.hero-media::after`); if you change the clip or the
grade, check the text stays readable.

**Before launch:** confirm the licence for the footage (the file name looks like a stock download). It shows a
real procedure with staff and a patient, and an equipment maker's name is faintly visible on phones. It is not
your facility, and nothing on the site says it is.

## Image rights

Several surgical photographs look like stock or supplier images (operating theatre scenes, the general pack
layout, gowns on mannequins, kit trays). Confirm you hold the right to use them on the web, or replace them,
before launch.

No generated imagery is used: the connected Higgsfield account had no credits.

## Where things live

```
src/content/site.ts       business details and publishing switches
src/content/products.ts   every category and product (set featured: true to give one a page)
src/app/                  pages, sitemap, robots, llms.txt, global styles (colour tokens at the top)
src/components/           header, footer, enquiry form, motion, product blocks
image-sources/            brochure crops and the enlarged masters (see "Images")
src/content/images.json   which master becomes which file in public/assets
scripts/                  image builder, preview server, post-build fix for Windows, site checks
PRODUCT.md, DESIGN.md     product and design context for future design work
.claude/, .cursor/        Impeccable design skill
```

## SEO notes

Each page has its own title, description, canonical URL and Open Graph tags; there is a sitemap, robots.txt,
llms.txt, and Organization, BreadcrumbList, ItemList and FAQPage structured data. `Product` markup is left out on
purpose: Google expects a price or reviews with it, and the site has neither. `LocalBusiness` markup is left out
until opening hours and a public-facing premises are confirmed.
