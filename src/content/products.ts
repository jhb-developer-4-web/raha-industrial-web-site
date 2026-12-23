/**
 * The complete product list. `featured: true` products get an image, a listing and their own page.
 * To expand the site later, give a product an image and set `featured` to true.
 *
 * `includes` lists selected pack components from the brochure, deliberately without quantities;
 * contents are confirmed per enquiry.
 */
export type CategorySlug =
  | "surgical-gowns"
  | "surgical-packs-drapes"
  | "orthopedic-packs"
  | "specialty-surgical-packs"
  | "wound-care-kits"
  | "personal-hygiene"
  | "maternity-care";

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  featured: boolean;
  /** Image key from src/content/images.json. */
  image?: string;
  /** "object" = product on white, shown uncropped. "scene" = photograph, cropped to fill. */
  fit?: "object" | "scene";
  focus?: string;
  alt?: string;
  /** The brochure photograph of the same product, kept as a second gallery picture. */
  catalogue?: string;
  summary: string;
  description?: string;
  includes?: string[];
};

export type Category = {
  slug: CategorySlug;
  name: string;
  short: string;
  /** H1 on the category page. */
  heading: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageFit: "object" | "scene";
  imageAlt: string;
  related: CategorySlug[];
};

export const categories: Category[] = [
  {
    slug: "surgical-gowns",
    name: "Surgical Gowns",
    short: "Single-use gowns for surgeons, staff and patients, plus two-piece scrub suits.",
    heading: "Disposable surgical gowns and theatre wear",
    intro:
      "Single-use gowns for the people on both sides of the procedure: plain and reinforced gowns for the surgical team, wrap gowns for patients and two-piece scrub suits for staff.",
    metaTitle: "Surgical Gown Manufacturer in Chennai",
    metaDescription:
      "Disposable surgical gowns, reinforced gowns, patient gowns and scrub suits from Raha Industrial & Health Care Products, Chennai.",
    image: "p-disposable-surgical-gown",
    imageFit: "object",
    imageAlt: "Blue disposable surgical gown",
    related: ["surgical-packs-drapes", "specialty-surgical-packs", "wound-care-kits"],
  },
  {
    slug: "surgical-packs-drapes",
    name: "Surgical Packs & Drapes",
    short: "General, cardiac and catheterisation packs assembled around the procedure.",
    heading: "Surgical drapes and procedure packs",
    intro:
      "Gowns, towels, drapes and table covers brought together in one pack for a procedure. Start from a general or cardiac configuration and tell us what your theatre needs changed.",
    metaTitle: "Surgical Drapes and Packs in Chennai",
    metaDescription:
      "General surgical packs, cardiovascular (CABG) drape packs and radial-femoral angiography packs. Enquire with your pack list.",
    image: "p-general-surgical-pack",
    imageFit: "object",
    imageAlt: "General surgical pack contents laid out",
    related: ["orthopedic-packs", "specialty-surgical-packs", "surgical-gowns"],
  },
  {
    slug: "orthopedic-packs",
    name: "Orthopedic Packs",
    short: "Drape packs for general orthopedics, total knee and total hip replacement.",
    heading: "Orthopedic drapes and joint replacement packs",
    intro:
      "Limb surgery needs drapes that seal around an extremity and stay put while it moves. Our orthopedic packs cover general work and total knee and hip replacement.",
    metaTitle: "Orthopedic Drape Packs: TKR and THR",
    metaDescription:
      "Orthopedic drape packs, total knee replacement (TKR) extremity packs and total hip replacement (THR) drape packs from Chennai.",
    image: "p-orthopedic-general-pack",
    imageFit: "scene",
    imageAlt: "Theatre team arranging an orthopedic drape",
    related: ["surgical-packs-drapes", "surgical-gowns", "specialty-surgical-packs"],
  },
  {
    slug: "specialty-surgical-packs",
    name: "Specialty Surgical Packs",
    short: "Obstetric, laparoscopy, urology, eye, ENT and neurosurgery drapes.",
    heading: "Specialty surgical packs by discipline",
    intro:
      "Drapes shaped for one job: fluid-collection pouches for obstetrics and urology, apertures for laparoscopy and eye surgery, and film windows for craniotomy.",
    metaTitle: "Labour, LSCS, Urology and Neuro Packs",
    metaDescription:
      "Labour, LSCS, laparoscopy, cystoscopy, TURP, ophthalmic, ENT and craniotomy drapes and packs from Raha Industrial, Chennai.",
    image: "cat-specialty",
    imageFit: "scene",
    imageAlt: "Specialty drape with a film window in use",
    related: ["surgical-packs-drapes", "surgical-gowns", "maternity-care"],
  },
  {
    slug: "wound-care-kits",
    name: "Wound Care & Medical Kits",
    short: "Ready-assembled dressing and dialysis kits in a single tray.",
    heading: "Dressing kits and dialysis kits",
    intro:
      "The small items a dressing change or dialysis session needs, laid out together in a disposable tray so nothing has to be gathered at the bedside.",
    metaTitle: "Dressing Kits and Dialysis Kits Manufacturer",
    metaDescription:
      "Disposable dressing kits and dialysis kits with tray, gauze swabs, cotton balls, forceps and drape. Enquire from anywhere in India.",
    image: "cat-wound",
    imageFit: "scene",
    imageAlt: "Dressings, gauze, bandage, scissors and forceps on a blue sheet",
    related: ["surgical-packs-drapes", "surgical-gowns", "personal-hygiene"],
  },
  {
    slug: "personal-hygiene",
    name: "Personal Hygiene",
    short: "Women's Life Care napkins for heavy and medium flow, and panty liners.",
    heading: "Sanitary napkins and panty liners",
    intro:
      "The Women's Life Care everyday range: a longer napkin for heavy flow, a shorter one for medium flow and a slim liner for the days around them.",
    metaTitle: "Sanitary Napkins and Panty Liners",
    metaDescription:
      "Women's Life Care 290 mm heavy flow napkins, 260 mm medium flow napkins and 155 mm anion panty liners.",
    image: "cat-hygiene",
    imageFit: "scene",
    imageAlt: "Women's Life Care sanitary napkin pack with a napkin",
    related: ["maternity-care", "wound-care-kits", "specialty-surgical-packs"],
  },
  {
    slug: "maternity-care",
    name: "Maternity Care",
    short: "Extra-long maternity pads in bikini, adhesive and belted styles.",
    heading: "Maternity pads for after delivery",
    intro:
      "Longer, deeper pads for the weeks after birth, in three ways of wearing them: bikini style with side loops, adhesive-backed and belted.",
    metaTitle: "Maternity Pads: Bikini, Sticky and Belted",
    metaDescription:
      "XL, XXL and XXXL maternity pads from Women's Life Care in bikini, sticky and belted styles. Made for post-delivery use.",
    image: "cat-maternity",
    imageFit: "scene",
    imageAlt: "Women's Life Care maternity pad pack with a belted pad",
    related: ["personal-hygiene", "specialty-surgical-packs", "surgical-gowns"],
  },
];

export const products: Product[] = [
  // Surgical gowns
  {
    slug: "disposable-surgical-gown",
    name: "Disposable Surgical Gown",
    category: "surgical-gowns",
    featured: true,
    image: "p-disposable-surgical-gown",
    catalogue: "gown-surgical",
    fit: "object",
    alt: "Blue long-sleeved disposable surgical gown with side ties",
    summary: "Full-length, long-sleeved single-use gown with tie closure.",
    description:
      "A full-length single-use gown with long sleeves, close-fitting cuffs and a tie closure, for the surgical team. Fabric type and weight are agreed when you enquire.",
  },
  {
    slug: "reinforced-surgical-gown",
    name: "Reinforced Surgical Gown",
    category: "surgical-gowns",
    featured: true,
    image: "p-reinforced-surgical-gown",
    catalogue: "gown-reinforced",
    fit: "object",
    alt: "Folded blue reinforced surgical gown",
    summary: "Extra layer on the front and sleeves for longer or wetter procedures.",
    description:
      "A surgical gown with a second layer where exposure is highest, across the front panel and the forearms. Commonly chosen for orthopedic work and other procedures with more fluid.",
  },
  {
    slug: "disposable-patient-gown",
    name: "Disposable Patient Gown",
    category: "surgical-gowns",
    featured: true,
    image: "p-disposable-patient-gown",
    catalogue: "gown-patient",
    fit: "object",
    alt: "Blue short-sleeved patient wrap gown",
    summary: "Short-sleeved wrap gown with a side tie.",
    description:
      "A wrap-front, short-sleeved gown that ties at the side, so it can be opened for examination without being removed. Used once and discarded.",
  },
  {
    slug: "disposable-scrub-suit",
    name: "Disposable Scrub Suit",
    category: "surgical-gowns",
    featured: true,
    image: "p-disposable-scrub-suit",
    catalogue: "scrub-suit",
    fit: "object",
    alt: "Green two-piece disposable scrub suit",
    summary: "Two-piece top and trousers for staff and visitors.",
    description:
      "A two-piece disposable top and trousers for theatre staff, visiting clinicians and anyone who needs clean clothing for a single shift or visit.",
  },

  // Packs and drapes
  {
    slug: "general-surgical-pack",
    name: "General Surgical Pack",
    category: "surgical-packs-drapes",
    featured: true,
    image: "p-general-surgical-pack",
    catalogue: "pack-general",
    fit: "object",
    alt: "General surgical pack contents: drapes in sizes M, L and XL, towels, gowns and a stand cover",
    summary: "Gowns, towels, drapes and covers for general surgery in one pack.",
    description:
      "A starting configuration for general surgery that brings the team's gowns and the patient and table drapes together, so theatre staff open one pack instead of collecting items one by one.",
    includes: [
      "SMS surgeon gowns",
      "Cellulose hand towels",
      "Large and medium absorbent drapes",
      "Mayo stand cover",
      "Laminated sheet",
      "Cautery bag",
    ],
  },
  {
    slug: "cardiovascular-drape-pack",
    name: "Cardiovascular (CABG) Drape Pack",
    category: "surgical-packs-drapes",
    featured: true,
    image: "p-cardiovascular-drape-pack",
    catalogue: "cardio-cabg",
    fit: "scene",
    alt: "Theatre team with a cardiovascular drape in place over the chest and leg",
    summary: "A multi-part drape set for coronary bypass surgery.",
    description:
      "Bypass surgery exposes the chest and the leg, and keeps several tables in use. This pack is organised in stages, from team gowning through the main screen drape and accessory sheets.",
    includes: [
      "CABG drape (screen sheet)",
      "Bilateral split sheet",
      "Triangle drape sheets",
      "Under-arm sheets",
      "Pump sheet and basin covers",
      "Surgeon gowns and towels",
    ],
  },
  {
    slug: "radial-femoral-angio-pack",
    name: "Radial Femoral Angiography Pack",
    category: "surgical-packs-drapes",
    featured: true,
    image: "p-radial-femoral-angio-pack",
    catalogue: "cath-angio",
    fit: "scene",
    alt: "Angiography drape with radial and femoral access openings",
    summary: "Cardiac catheterisation drape with radial and femoral access.",
    description:
      "A cardiac catheterisation pack built around a drape with access openings for the radial and femoral routes, with the covers and gowns the cath lab needs alongside it.",
    includes: [
      "Radial femoral angio drape",
      "SSMMS basin cover",
      "Laminated trolley sheet",
      "Absorbent and plain sheets",
      "Surgeon gowns and towels",
      "Operation tape",
    ],
  },

  // Orthopedic
  {
    slug: "orthopedic-general-pack",
    name: "Orthopedic General Pack",
    category: "orthopedic-packs",
    featured: true,
    image: "p-orthopedic-general-pack",
    catalogue: "ortho-general",
    fit: "scene",
    alt: "Theatre team arranging an orthopedic drape around a knee",
    summary: "Reinforced gowns and taped drapes for general orthopedic work.",
    description:
      "The everyday orthopedic configuration: reinforced gowns for the team and large drapes with tape for positioning around a limb.",
    includes: [
      "Reinforced surgeon gowns",
      "Ortho sheet with full side tape",
      "Large drapes with centre tape",
      "Laminated trolley sheet",
      "Leggings",
      "Mayo stand cover",
    ],
  },
  {
    slug: "total-knee-replacement-pack",
    name: "Total Knee Replacement Pack",
    category: "orthopedic-packs",
    featured: true,
    image: "p-total-knee-replacement-pack",
    catalogue: "ortho-tkr",
    fit: "scene",
    alt: "Knee draped for total knee replacement",
    summary: "TKR extremity pack with U-drape and stockinette.",
    description:
      "An extremity pack for total knee replacement, with the limb drapes, stockinette and table covers arranged in separate parts in the order they are opened.",
    includes: [
      "Extremity drape",
      "U-drape",
      "Stockinette",
      "Adhesive drape sheets",
      "Instrument table and Mayo covers",
      "Surgeon gowns and towels",
    ],
  },
  {
    slug: "total-hip-replacement-pack",
    name: "Total Hip Replacement Pack",
    category: "orthopedic-packs",
    featured: true,
    image: "p-total-hip-replacement-pack",
    catalogue: "ortho-thr",
    fit: "scene",
    alt: "Hip draped for total hip replacement",
    summary: "THR drape pack with hip drape and adhesive split sheet.",
    description:
      "A drape pack for total hip replacement, combining the hip drape and split sheet with covers for a larger instrument set-up.",
    includes: [
      "Hip drape",
      "Adhesive split sheet (U-drape)",
      "Regular and large instrument table covers",
      "Stockinette",
      "Operation tape and cautery bags",
      "Surgeon gowns and towels",
    ],
  },

  // Specialty
  {
    slug: "labour-pack",
    name: "Labour Pack",
    category: "specialty-surgical-packs",
    featured: true,
    image: "p-labour-pack",
    catalogue: "labour-mat",
    fit: "scene",
    alt: "Labour drape with leg supports and a fluid collecting pouch",
    summary: "Delivery pack with a fluid-collecting mat.",
    description:
      "For normal delivery. The mat has a pouch that collects fluid at the foot of the bed, which keeps the floor and linen cleaner and makes loss easier to see.",
    includes: [
      "Delivery mat with fluid-collecting pouch",
      "Absorbent perineal sheet with tapes",
      "Disposable leggings",
      "SMMS surgeon gowns",
      "Hand towels",
    ],
  },
  {
    slug: "lscs-pack",
    name: "LSCS (Caesarean) Pack",
    category: "specialty-surgical-packs",
    featured: true,
    image: "p-lscs-pack",
    catalogue: "lscs",
    fit: "scene",
    alt: "Caesarean drape with a fluid collection pouch",
    summary: "General or C-section drape configurations.",
    description:
      "For lower segment caesarean section, available as a general pack with a centre-hole sheet or built around a C-section drape with its own collection pouch.",
    includes: [
      "C-section drape with pouch, or centre-hole sheet",
      "Surgeon gowns",
      "Cellulose hand towels",
      "Absorbent drapes",
      "Laminated trolley sheet",
      "Mayo stand cover",
    ],
  },
  {
    slug: "laparoscopy-pack",
    name: "Laparoscopy Pack",
    category: "specialty-surgical-packs",
    featured: true,
    image: "p-laparoscopy-pack",
    catalogue: "laparoscopy",
    fit: "scene",
    alt: "Laparoscopy drape with ports in place",
    summary: "Centre-opening drape with leggings and laminated gowns.",
    description:
      "A pack for laparoscopic procedures, with a wide centre-opening drape and leggings for the lithotomy position.",
    includes: [
      "Laparoscopy centre-hole drape",
      "Laminated SMMS surgeon gowns",
      "Large absorbent adhesive drapes",
      "Disposable leggings",
      "Laminated trolley sheet",
      "Mayo stand cover",
    ],
  },
  {
    slug: "turp-drape-pack",
    name: "TURP Drape Pack",
    category: "specialty-surgical-packs",
    featured: true,
    image: "p-turp-drape-pack",
    catalogue: "turp",
    fit: "scene",
    alt: "Urology drape with leggings and irrigation pouch",
    summary: "Urology drape with attached leggings and irrigation pouch.",
    description:
      "For transurethral resection of the prostate. Leggings are attached to the drape, and a pouch handles irrigation fluid.",
    includes: [
      "TURP drape with attached leggings",
      "Screen sheet",
      "Basin cover",
      "Laminated trolley sheets",
      "Operation tape",
      "Cautery bag",
    ],
  },
  {
    slug: "craniotomy-neuro-pack",
    name: "Craniotomy Drape & Neuro Pack",
    category: "specialty-surgical-packs",
    featured: true,
    image: "p-craniotomy-neuro-pack",
    catalogue: "craniotomy",
    fit: "scene",
    alt: "Craniotomy drape with film window and collection pouch",
    summary: "Film-window craniotomy drape within a neurosurgery pack.",
    description:
      "A neurosurgery pack built around a craniotomy drape with an incise film window and collection pouch, plus the sheets a long neuro case uses.",
    includes: [
      "Craniotomy drape",
      "Large absorbent adhesive drapes",
      "Screen sheet",
      "Laminated trolley sheets",
      "Chair cover",
      "Cautery bag",
    ],
  },
  {
    slug: "ophthalmic-drape",
    name: "Ophthalmic Drape",
    category: "specialty-surgical-packs",
    featured: true,
    image: "p-ophthalmic-drape",
    catalogue: "ophthalmic",
    fit: "scene",
    alt: "Ophthalmic drape with a single-eye aperture and fluid pouch",
    summary: "Single-eye aperture with a fluid pouch.",
    description:
      "A drape for eye surgery that exposes one eye through a small aperture, with a pouch to catch irrigation fluid.",
  },
  {
    slug: "ent-split-drape",
    name: "ENT Split Drape",
    category: "specialty-surgical-packs",
    featured: false,
    image: "ent",
    fit: "scene",
    alt: "ENT split drape framing the face",
    summary: "Split drape that frames the head and neck.",
    description:
      "A split sheet for ear, nose and throat procedures that can be fitted closely around the head and neck.",
  },
  {
    slug: "cystoscopy-pack",
    name: "Cystoscopy Pack",
    category: "specialty-surgical-packs",
    featured: false,
    image: "cystoscopy",
    fit: "scene",
    alt: "Cystoscopy drape with access window",
    summary: "Urology drape pack with leggings and screen sheet.",
    description: "A urology pack for cystoscopy, combining the cystoscopy drape with leggings and trolley covers.",
    includes: ["Cystoscopy drape", "Leggings", "Screen sheet", "Basin cover", "Laminated trolley sheets"],
  },

  // Wound care
  {
    slug: "dressing-kit",
    name: "Dressing Kit",
    category: "wound-care-kits",
    featured: true,
    image: "p-dressing-kit",
    fit: "scene",
    alt: "Dressing set on a blue drape: a tray with cotton balls and gauze, gauze stack, bandage roll, dressings, scissors and forceps",
    summary: "One tray with what a dressing change needs.",
    description: "A single-use tray for a routine dressing change, with swabs, forceps and a drape already in place.",
    includes: [
      "Disposable tray and bowl",
      "Gauze swabs and cotton balls",
      "Dressing pad, 10 × 20 cm",
      "Centre-hole sheet",
      "Forceps",
    ],
  },
  {
    slug: "dialysis-kit",
    name: "Dialysis Kit",
    category: "wound-care-kits",
    featured: true,
    image: "p-dialysis-kit",
    catalogue: "dialysis-kit",
    fit: "scene",
    alt: "Dialysis kit contents laid out on a blue drape",
    summary: "Connection and disconnection essentials in one kit.",
    description: "The disposables for a dialysis session gathered into one kit, so each patient station is set up the same way.",
    includes: ["Disposable tray and bowls", "Gauze swabs and cotton balls", "Laminated drape", "Forceps", "Wrap"],
  },

  // Personal hygiene
  {
    slug: "heavy-flow-napkin-290",
    name: "290 mm Heavy Flow Napkins",
    category: "personal-hygiene",
    featured: true,
    image: "cutout/napkin-290-pack",
    fit: "object",
    alt: "Green Women's Life Care 290 mm napkin pack",
    summary: "The longest everyday napkin, with wings, for heavy days and nights.",
    description: "A 290 mm winged napkin for heavier flow and overnight use.",
  },
  {
    slug: "medium-flow-napkin-260",
    name: "260 mm Medium Flow Napkins",
    category: "personal-hygiene",
    featured: true,
    image: "napkin-260-pack",
    fit: "object",
    alt: "Pink Women's Life Care 260 mm napkin pack",
    summary: "A winged napkin for medium-flow days.",
    description: "A 260 mm winged napkin for regular daytime use.",
  },
  {
    slug: "anion-panty-liner-155",
    name: "155 mm Anion Panty Liners",
    category: "personal-hygiene",
    featured: true,
    image: "cutout/liner-155-pack",
    fit: "object",
    alt: "Purple Women's Life Care anion panty liner pack",
    summary: "A slim liner for light days.",
    description: "A slim 155 mm liner for light flow and the days before and after a period.",
  },

  // Maternity
  {
    slug: "xxxl-bikini-maternity-pad",
    name: "XXXL Bikini Style Maternity Napkins",
    category: "maternity-care",
    featured: true,
    image: "p-xxxl-bikini-maternity-pad",
    catalogue: "bikini-xxxl-pad",
    fit: "scene",
    alt: "XXXL bikini style maternity napkin with side loops",
    summary: "Panty-free, held by a soft hip belt.",
    description:
      "Our largest pad in bikini form. A hip belt holds it in place without underwear, and raised elastic side walls help guard against side leaks.",
  },
  {
    slug: "xxxl-sticky-maternity-pad",
    name: "XXXL Sticky Maternity Pads",
    category: "maternity-care",
    featured: true,
    image: "p-xxxl-sticky-maternity-pad",
    catalogue: "sticky-xxxl-pad",
    fit: "scene",
    alt: "XXXL adhesive-backed maternity pad",
    summary: "Adhesive-backed, worn with your own underwear.",
    description:
      "The XXXL pad with an adhesive back and release paper, to wear with ordinary underwear. Elastic side walls help guard against side leaks.",
  },
  {
    slug: "xxl-bikini-napkin",
    name: "XXL Bikini Style Napkins",
    category: "maternity-care",
    featured: true,
    image: "p-xxl-bikini-napkin",
    catalogue: "bikini-xxl-pad",
    fit: "scene",
    alt: "XXL bikini style maternity napkin with loops",
    summary: "Bikini style with side loops, in XXL.",
    description: "A maternity napkin with elastic side loops, so it can be worn without a separate belt or panty.",
  },
  {
    slug: "xl-belted-maternity-pad",
    name: "XL Belted Maternity Pads",
    category: "maternity-care",
    featured: true,
    image: "belted-xl-pack",
    fit: "object",
    alt: "Yellow XL belted maternity pad pack",
    summary: "Belted pad in extra large.",
    description: "A belted pad in XL. The pack shows pads supplied with a belt free inside.",
  },
  {
    slug: "xxl-belted-maternity-pad",
    name: "XXL Belted Maternity Pads",
    category: "maternity-care",
    featured: true,
    image: "p-xxl-belted-maternity-pad",
    catalogue: "belted-xxl-pad",
    fit: "scene",
    alt: "XXL belted maternity pad with its belt",
    summary: "Belted pad in double extra large.",
    description: "The belted maternity pad in a longer XXL size.",
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const productsIn = (slug: CategorySlug) => products.filter((p) => p.category === slug && p.featured);
export const unlistedIn = (slug: CategorySlug) => products.filter((p) => p.category === slug && !p.featured);
export const productPath = (p: Product) => `/products/${p.category}/${p.slug}/`;
export const categoryPath = (slug: CategorySlug) => `/products/${slug}/`;
export const enquiryPath = (slug?: string) => `/contact/${slug ? `?product=${slug}` : ""}#enquiry`;
