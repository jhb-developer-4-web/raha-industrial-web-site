# Design system

## Colour (current)
The client's healthcare guide: clean white `#FFFFFF` (about 60%), deep navy `#0F2A3D` (text, headings, footer, video
washes), care teal `#0E7C86` (buttons, links, accents, the call to action), mint mist `#E6F4F5` (alternate sections and
cards). `#0A6A73` for small teal text on mint; `#7FD0D6` for accents on navy. No gold, no second accent family. The logo
is unchanged. This replaces every green or botanical palette described further down; product photographs keep their own
colours. Contrast checked with axe on all 38 pages.

## Idea
An international healthcare and wellness brand, not a template. The homepage opens on operating-theatre footage
under an emerald grade, with an editorial serif headline on the left and, on the right, four product families
composed as separate objects: different scales, overlaps and heights, each with its own idle float, a soft
contact shadow and an elegant label. A transparent header floats over it and turns deep emerald on scroll.

## Colour (botanical healthcare)
| Token | Hex | Use |
| --- | --- | --- |
| `--forest` (Deep Emerald) | #123F38 | hero, quality, footer, headings and primary buttons on light |
| `--botanical` | #276B5D | contact and closing call-to-action bands |
| `--sage` | #83AAA0 | brand story, hover states |
| `--steel` | #688A9B | field borders |
| `--mist` (Soft Mint) | #D5E5DF | range, alternating sections |
| `--blue-grey` | #DCE6E8 | about and featured-product sections |
| `--neutral` (Warm Ivory) | #F2F0E8 | header, quiet sections, page background |
| `--champagne` | #D7C39A | accents and links on dark sections, drifting specks |
| `--rose` | #B77D91 | one faint leaf shadow only; the logo and packaging carry the rest |

Every section takes one `tone-*` class, which sets the role variables (`--heading`, `--text`, `--muted`,
`--link`, `--rule`, `--btn-bg` ...). Neighbouring sections never share a tone, except where a page header runs
into its first section. `--slate` (#24413B) is the body text colour on light tones. White text on sage reaches
only about 2.7:1, so text on sage is `--ink` #0B211D.

## Background motion (CSS only, off when motion is reduced)
- `fx-waves` (dark sections): a translucent colour glow drifting over 18s, and a bottom edge that is a slow
  20s wave painted in the next section's colour (`to-sage`, `to-mist`, `to-forest`), so the join moves softly.
- `fx-leaves` (light sections): faint leaf shadows, forest top right and rose bottom left, swaying over 16s.
- `<Particles />`: ten champagne specks drifting up, only in the home quality and about mission sections.
- Hero: only the grade over the video. Used sparingly; never on the same section as each other.

## Type
DM Serif Display (400, with its italic) for page and section titles and brand storytelling; the second line of
the hero headline is its italic. Manrope 400-800 for everything that informs: navigation, buttons, product
names, lists, forms and body text (16px, about 65ch). Headings use clamp(); no eyebrow labels above headings.

## Navigation
Transparent over the home hero with white links and a light plate behind the logo (its navy lettering needs one);
deep emerald with blur after 24px of scroll. Inner pages: translucent ivory with blur. No borders. Active link:
a 2px champagne (home) or emerald underline that slides in on hover; siblings dim while one is hovered.
Products opens a two-column panel. The mobile drawer is emerald with serif links that rise in one by one.

## Hero podium (HeroPodium.tsx)
The right of the hero is the client's podium photograph with only its white backdrop made transparent, and its plain
marble base continued downwards by 100px so the pills clear the products (`image-sources/masters/hero-podium.png`; the
supplied original is `originals/hero-podium-white.png`). Three glass pills (translucent emerald, champagne hairline,
icon badge) rest on the base and float 6px on staggered beats; on phones they straddle the podium's foot in a row of
three. The two hero buttons are matching glass surfaces that lift 4px with a sliding arrow. All motion is CSS and off
for reduced motion.

## Spacing and layout
The scale lives in `:root` in globals.css; change density there. Sections `--section` (44 to 80px), calls to action,
catalogue groups and page heads `--section-compact` (40 to 56px), heading block to content `--stack` (24 to 36px).
Content is at most 1280px wide. Header 76px (68px on phones). Product tiles sit two to a row on phones. The home hero
is `clamp(560px, 86svh, 760px)` so the next section shows below it.

## Products menu and floating cards
The header menu is a mega panel: the seven families with thumbnails in two columns, beside an emerald panel with the
podium picture and "View the full range". Its pictures load on first open. Cards across the site carry `.floaty`
(globals.css): a slow rise and fall, staggered, paused under pointer or focus, off for reduced motion.

## Product pages (app/products/**, ProductCard.tsx, ProductGallery.tsx)
One card for the overview, category and product pages: 4:3 picture, name, summary, View details and Enquire. Pictures
shot on white are shown whole on a studio backdrop (`fit: "object"`); photographs fill the frame (`fit: "scene"`).
Overview: emerald hero with three real products, sticky category pills, then each family as an editorial split with
alternating sides. Category: collection hero, cards on deep emerald, related categories with pictures. Product: gallery
(new picture plus the brochure picture), facts, enquiry buttons, overview, related products. Which picture belongs to
which product is set in `content/products.ts` (`image`, `catalogue`). Tailwind throughout.

## About page (app/about/page.tsx)
Dark video hero, then alternating ivory and emerald sections: company (picture pair), story (picture and 99% figure),
parent company (drawn "16+" panel, no photograph exists), brand (soft sage, floating packs), business focus cards,
mission and vision, quality, enquiry. The video is a stock laboratory clip (`video/about-source.mp4`), not the
company's premises; phones show a still. Factory pictures are illustrations to be replaced with real photographs.
Tailwind; `about.css` holds only the video wash and the float.

## Manufacturing story (ManufacturingStory.tsx)
Second home section, built to the client's reference: eyebrow, serif heading, three strengths and an emerald button with
a champagne edge; at the right three pictures in rounded four-cornered frames (clip paths measured from the reference)
over a champagne outline, with mint and emerald waves along the foot. Pictures reveal in turn and drift on scroll.
Pictures are `image-sources/masters/legacy-*.png`, cut from the reference: they look computer-made and must be replaced
with real photographs before launch. Styled with Tailwind (`tailwind.css` lists the components that use it).

## Range showcase (RangeShowcase.tsx)
Self-running, centre-focused showcase: the seven families with some of their products between them (14 cards, listed in
`app/page.tsx`). Each card is a finished banner (`image-sources/masters/range-*.png`, all 1754:897). Product banners are
a soft panel in the family's colour with the site's own name and summary beside the client's whole photograph. The
family colour also rings the centre card and glows behind it. Neighbours sit tucked behind, dimmed and blurred.
Advances every 3s; stops for pointer, touch and keyboard focus; off for reduced motion. No arrows or dots, by the
client's choice: swipe, click a side card or use the arrow keys. Tailwind, compiled for this one component
(`range-showcase.css`, no preflight).

## Shape and depth
4px radius. Sections are told apart by colour and spacing, never by a rule between them (no borders at section
edges, under the header or above the footer). Hairline rules appear only inside lists and accordions, instead of cards. Shadows only under cut-out products, menus and the scrolled header.

## Imagery
`media-object`: product on white, never cropped. `media-scene`: photograph, fills its frame in lists and is
shown whole on the product page. Product frames are capped at 560px because the source pictures are small.
All files are generated by `npm run images` from `image-sources/masters/` (see README).

## Motion
Hero headline rises and products settle in once. Below the fold, content fades up and images wipe in.
Light parallax on the brand story only. Lenis smooth scrolling. Everything is visible without JavaScript and
motion is off under `prefers-reduced-motion`. Easing: `cubic-bezier(0.19, 1, 0.22, 1)`.

## Layout
1320px content width, fluid gutters. Breakpoints: 1120 (drawer navigation), 960 (single column), 620 (phone).
