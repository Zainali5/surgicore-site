// Site-wide content. Everything a non-developer may need to edit lives here.

export const SITE = {
  name: "SurgiCore International",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.surgicoreinternational.com",
  phone: "+92 308 5430325",
  phoneLink: "+923085430325",
  whatsapp: "923085430325",
  // Placeholders: replace with real details (they are highlighted on the site until then)
  email: "sales@yourdomain.com",
  address: "Street, Sialkot 51310, Pakistan",
  hours: "Mon–Sat, 9:00–18:00 (PKT, GMT+5)",
};

/** True only on the real domain. Concept deployments stay out of search engines. */
export const IS_LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export type Category = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  image?: string;
};

export type Product = {
  code: string;
  slug: string;
  name: string;
  category: string;
  sizes: string[];
  summary: string;
  image?: string;
};

export const CATEGORIES: Category[] = [
  { slug: "general-surgical", name: "General Surgical Instruments", short: "General Surgical",
    blurb: "Scissors, haemostatic forceps, needle holders, retractors and scalpel handles for theatres and clinics." },
  { slug: "dental", name: "Dental Instruments", short: "Dental",
    blurb: "Extraction forceps, elevators, scalers and examination instruments for dental practices." },
  { slug: "orthopedic", name: "Orthopedic Instruments", short: "Orthopedic",
    blurb: "Bone cutters, rongeurs, bone-holding forceps and orthopedic retractors." },
  { slug: "gynecology-obstetrics", name: "Gynecology & Obstetrics Instruments", short: "Gynecology & Obstetrics",
    blurb: "Specula, tenacula, uterine sounds and obstetric forceps." },
  { slug: "veterinary", name: "Veterinary Surgical Instruments", short: "Veterinary",
    blurb: "Small-animal surgery kits, spay hooks, retractors and castration tools." },
  { slug: "livestock-equine", name: "Livestock & Equine Instruments", short: "Livestock & Equine",
    blurb: "Hoof knives, nippers, rasps and farm care instruments." },
  { slug: "beauty-manicure", name: "Beauty, Manicure & Pedicure Instruments", short: "Beauty & Manicure",
    blurb: "Cuticle nippers, pushers, nail clippers and tweezers for salons and retail brands." },
  { slug: "barber-hairdressing", name: "Barber & Hairdressing Tools", short: "Barber & Hairdressing",
    blurb: "Cutting and thinning scissors, razors and accessories for barbers and stylists." },
];

const P = (code: string, name: string, category: string, sizes: string[], summary: string): Product => ({
  code, name, category, sizes, summary,
  slug: `${code}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
});

// Sample catalogue to show the layout. Replace with the real product list.
export const PRODUCTS: Product[] = [
  P("GS-101", "Mayo Dissecting Scissors, Curved", "general-surgical", ["14 cm", "17 cm", "23 cm"], "Heavy scissors for cutting tough tissue and fascia."),
  P("GS-112", "Metzenbaum Scissors, Curved", "general-surgical", ["14 cm", "18 cm", "20 cm"], "Fine, long-handled scissors for delicate tissue dissection."),
  P("GS-130", "Kelly Haemostatic Forceps", "general-surgical", ["14 cm", "16 cm"], "Ratcheted forceps for clamping larger vessels."),
  P("GS-145", "Mayo-Hegar Needle Holder", "general-surgical", ["14 cm", "16 cm", "18 cm"], "Needle holder with serrated jaws and ratchet lock."),
  P("GS-160", "Scalpel Handle No. 3", "general-surgical", ["12 cm"], "Fits standard No. 10–15 blades."),
  P("GS-175", "Adson Tissue Forceps, 1×2 Teeth", "general-surgical", ["12 cm"], "Fine-tipped forceps for skin and delicate tissue."),
  P("DN-201", "Extraction Forceps, Upper Molars", "dental", ["Fig. 17", "Fig. 18"], "Anatomically shaped beaks for upper molar extraction."),
  P("DN-214", "Straight Elevator", "dental", ["2 mm", "3 mm", "4 mm"], "Luxating elevator with ergonomic handle."),
  P("DN-230", "Sickle Scaler, Double-Ended", "dental", ["Standard"], "For supragingival calculus removal."),
  P("DN-240", "Mouth Mirror Handle", "dental", ["Standard"], "Cone-socket handle for standard mirror heads."),
  P("OR-301", "Liston Bone Cutting Forceps", "orthopedic", ["19 cm", "24 cm"], "Compound-action cutter for cortical bone."),
  P("OR-315", "Bone Holding Forceps, Self-Retaining", "orthopedic", ["20 cm", "26 cm"], "Holds bone fragments securely during fixation."),
  P("OR-330", "Rongeur, Double Action", "orthopedic", ["18 cm", "23 cm"], "Double-action rongeur for removing bone."),
  P("GY-401", "Sims Vaginal Speculum", "gynecology-obstetrics", ["Small", "Medium", "Large"], "Double-ended speculum for examination."),
  P("GY-410", "Pozzi Tenaculum Forceps", "gynecology-obstetrics", ["25 cm"], "Single-tooth tenaculum for grasping the cervix."),
  P("GY-425", "Uterine Sound, Graduated", "gynecology-obstetrics", ["32 cm"], "Malleable sound with cm graduations."),
  P("VT-501", "Spay Hook", "veterinary", ["Small", "Large"], "Snook-pattern hook for ovariohysterectomy."),
  P("VT-520", "Bloodless Castrator", "veterinary", ["30 cm", "40 cm"], "Heavy-duty castrator for calves and lambs."),
  P("VT-535", "Small Animal Surgery Kit, 12 Pieces", "veterinary", ["Standard"], "Core instruments for routine small-animal surgery."),
  P("LS-601", "Hoof Knife, Double-Edged", "livestock-equine", ["Standard"], "Razor-sharp hoof knife for trimming and paring."),
  P("LS-615", "Hoof Nippers", "livestock-equine", ['14"', '15"'], "Hardened jaws for trimming hoof walls."),
  P("LS-630", "Hoof Rasp", "livestock-equine", ['14"'], "Double-sided rasp for levelling and finishing."),
  P("BT-701", "Cuticle Nipper", "beauty-manicure", ["Jaw 1/4", "Jaw 1/2"], "Spring-action nipper with fine, sharp jaws."),
  P("BT-715", "Cuticle Pusher, Double-Ended", "beauty-manicure", ["Standard"], "Pusher and scraper in one instrument."),
  P("BT-730", "Slant Tweezer", "beauty-manicure", ["9.5 cm"], "Precision-aligned slanted tips."),
  P("BR-801", "Hairdressing Scissors", "barber-hairdressing", ['5.5"', '6"', '6.5"'], "Convex-edge cutting scissors with finger rest."),
  P("BR-810", "Thinning Scissors, 30 Teeth", "barber-hairdressing", ['6"'], "Texturising scissors for blending and thinning."),
  P("BR-825", "Straight Razor, Folding", "barber-hairdressing", ["Standard"], "Folding razor for replaceable half-blades."),
];

export const FEATURED = ["GS-101", "GS-145", "DN-201", "OR-301", "VT-535", "LS-601", "BT-701", "BR-801"];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const productsIn = (slug: string) => PRODUCTS.filter((p) => p.category === slug);
export const productUrl = (p: Product) => `/products/${p.category}/${p.slug}`;
export const waLink = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
