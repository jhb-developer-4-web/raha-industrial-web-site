/**
 * Business facts and publishing switches. Everything here comes from the company brochure
 * unless a comment says otherwise.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.rahalifecare.com").replace(/\/$/, ""),
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",

  brand: "Women's Life Care",
  company: "Raha Industrial & Health Care Products",
  associate: "Amaze Associate",
  parent: "Sri Ragavendra Electronics",
  parentBrand: "Indel",
  tagline: "like a mother",
  slogan: "Health & Cheerfulness Makes You More Beautiful.",

  phone: "+91 98843 44691",
  phoneHref: "tel:+919884344691",
  /** Confirm this number is registered on WhatsApp. */
  whatsapp: "919884344691",
  email: "womenslifecare@gmail.com",

  address: {
    street: "1/746, Thiruvalluvar Nagar, First Cross Street",
    /** Brochure spells it "Injampakkam"; the brief uses "Injambakkam". */
    locality: "Injambakkam",
    city: "Chennai",
    postalCode: "600115",
    region: "Tamil Nadu",
    country: "India",
  },
};

export const publishing = {
  /**
   * Set to true only after the client has supplied current test reports / certificates for the
   * brochure statements in `brochureClaims`. While false, none of them appear anywhere on the site.
   */
  claimsVerified: false,
  /** Set to true once the client approves the mission and vision wording. */
  missionApproved: false,
  /** Small "to be confirmed" notes for client review. Set to false before going live. */
  showReviewNotes: false,
};

export const brochureClaims = [
  "pH level neutral",
  "Dioxin free",
  "Chlorine free",
  "Lead free",
  "Tested to IS 5405 (the brochure cites the withdrawn 1980 edition; confirm the current one)",
  "Tested and certified through the Ministry of Textiles",
  "Wound care kits are EO sterilised",
];

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.city} - ${site.address.postalCode}, ${site.address.region}, ${site.address.country}`;

export const mapQuery = encodeURIComponent(fullAddress);

/**
 * The embedded map. The full street address does not resolve to a single point on Google Maps,
 * so this shows the neighbourhood. Replace with exact coordinates ("12.9xxx,80.2xxx") once confirmed.
 */
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent("Injambakkam, Chennai, Tamil Nadu 600115")}&z=15&output=embed`;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
