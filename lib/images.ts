// Generated from Wikimedia Commons picks. Example photos until SurgiCore supplies its own.

export type Img = { src: string; contain?: boolean; example?: boolean };

const P: Record<string, Img> = {
  "GS-101": { src: "/images/p-gs-101.jpg", example: true },
  "GS-112": { src: "/images/p-gs-112.jpg", example: true },
  "GS-130": { src: "/images/p-gs-130.jpg", example: true },
  "GS-145": { src: "/images/p-gs-145.jpg", example: true },
  "GS-160": { src: "/images/p-gs-160.jpg", example: true },
  "GS-175": { src: "/images/p-gs-175.jpg", example: true },
  "DN-201": { src: "/images/p-dn-201.jpg", example: true },
  "DN-214": { src: "/images/p-dn-214.jpg", example: true },
  "DN-230": { src: "/images/p-dn-230.jpg", example: true, contain: true },
  "OR-301": { src: "/images/p-or-301.jpg", example: true },
  "GY-401": { src: "/images/p-gy-401.jpg", example: true },
  "GY-410": { src: "/images/p-gy-410.jpg", example: true },
  "LS-601": { src: "/images/p-ls-601.jpg", example: true },
  "LS-615": { src: "/images/p-ls-615.jpg", example: true },
  "LS-630": { src: "/images/p-ls-630.jpg", example: true },
  "BT-701": { src: "/images/p-bt-701.jpg", example: true },
  "BT-730": { src: "/images/p-bt-730.jpg", example: true },
  "BR-801": { src: "/images/p-br-801.jpg", example: true, contain: true },
  "BR-810": { src: "/images/p-br-810.jpg", example: true },
};

const C: Record<string, Img> = {
  "general-surgical": { src: "/images/c-general-surgical.jpg" },
  "dental": { src: "/images/c-dental.jpg" },
  "orthopedic": { src: "/images/c-orthopedic.jpg" },
  "gynecology-obstetrics": { src: "/images/c-gynecology-obstetrics.jpg" },
  "veterinary": { src: "/images/c-veterinary.jpg" },
  "livestock-equine": { src: "/images/c-livestock-equine.jpg" },
  "beauty-manicure": { src: "/images/c-beauty-manicure.jpg", contain: true },
  "barber-hairdressing": { src: "/images/c-barber-hairdressing.jpg" },
};

export const SCENES: Record<"hero" | "about" | "workshop", Img | undefined> = {
  hero: { src: "/images/s-hero.jpg" },
  about: { src: "/images/s-about.jpg" },
  workshop: { src: "/images/s-workshop.jpg" },
};

export const productImage = (p: { code: string }): Img | undefined => P[p.code];
export const categoryImage = (slug: string): Img | undefined => C[slug];

export const CREDITS: { usedFor: string; file: string; title: string; page: string; license: string; artist: string }[] = [
  {
    "usedFor": "Mayo Dissecting Scissors",
    "file": "p-gs-101.jpg",
    "title": "Mayo surgical scissors",
    "page": "https://commons.wikimedia.org/wiki/File:Mayo_surgical_scissors.jpg",
    "license": "Public domain",
    "artist": "آرمین"
  },
  {
    "usedFor": "Metzenbaum Scissors",
    "file": "p-gs-112.jpg",
    "title": "Metzenbaum scissors 04",
    "page": "https://commons.wikimedia.org/wiki/File:Metzenbaum_scissors_04.jpg",
    "license": "CC0",
    "artist": "Saltanat ebli"
  },
  {
    "usedFor": "Kelly Haemostatic Forceps",
    "file": "p-gs-130.jpg",
    "title": "File:Hemostat 03",
    "page": "https://commons.wikimedia.org/wiki/File:Hemostat_03.jpg",
    "license": "CC0",
    "artist": "SnowBink"
  },
  {
    "usedFor": "Mayo-Hegar Needle Holder",
    "file": "p-gs-145.jpg",
    "title": "File:Needle holder 02",
    "page": "https://commons.wikimedia.org/wiki/File:Needle_holder_02.JPG",
    "license": "Public domain",
    "artist": "آرمین"
  },
  {
    "usedFor": "Scalpel Handle",
    "file": "p-gs-160.jpg",
    "title": "File:Scalpel 01",
    "page": "https://commons.wikimedia.org/wiki/File:Scalpel_01.jpg",
    "license": "CC0",
    "artist": "Saltanat ebli"
  },
  {
    "usedFor": "Adson Tissue Forceps",
    "file": "p-gs-175.jpg",
    "title": "File:Anatomical Forceps",
    "page": "https://commons.wikimedia.org/wiki/File:Anatomical_Forceps.JPG",
    "license": "CC0",
    "artist": "Saltanat ebli"
  },
  {
    "usedFor": "Extraction Forceps",
    "file": "p-dn-201.jpg",
    "title": "File:Dental extraction forceps",
    "page": "https://commons.wikimedia.org/wiki/File:Dental_extraction_forceps.jpg",
    "license": "CC BY-SA 4.0",
    "artist": "Revolver00870"
  },
  {
    "usedFor": "Straight Elevator",
    "file": "p-dn-214.jpg",
    "title": "File:Warwick james dental elevators",
    "page": "https://commons.wikimedia.org/wiki/File:Warwick_james_dental_elevators.jpg",
    "license": "CC BY-SA 4.0",
    "artist": "Sadandy"
  },
  {
    "usedFor": "Sickle Scaler",
    "file": "p-dn-230.jpg",
    "title": "Dental scaler",
    "page": "https://commons.wikimedia.org/wiki/File:Dental_scaler.JPG",
    "license": "CC BY-SA 2.5",
    "artist": "Haragayato"
  },
  {
    "usedFor": "Liston Bone Cutting Forceps",
    "file": "p-or-301.jpg",
    "title": "File:Liston Bone Cutting Forcep curved 01",
    "page": "https://commons.wikimedia.org/wiki/File:Liston_Bone_Cutting_Forcep_curved_01.jpg",
    "license": "CC BY-SA 3.0",
    "artist": "AfroBrazilian"
  },
  {
    "usedFor": "Sims Vaginal Speculum",
    "file": "p-gy-401.jpg",
    "title": "Sim's double-bladed vaginal speculum",
    "page": "https://commons.wikimedia.org/wiki/File:Sim%27s_double-bladed_vaginal_speculum.jpg",
    "license": "CC BY-SA 4.0",
    "artist": "Sarindam7"
  },
  {
    "usedFor": "Pozzi Tenaculum Forceps",
    "file": "p-gy-410.jpg",
    "title": "Tenuculum 0",
    "page": "https://commons.wikimedia.org/wiki/File:Tenuculum_0.jpg",
    "license": "CC0",
    "artist": "SnowBink"
  },
  {
    "usedFor": "Hoof Knife",
    "file": "p-ls-601.jpg",
    "title": "Hoof knife",
    "page": "https://commons.wikimedia.org/wiki/File:Hoof_knife.jpg",
    "license": "CC BY-SA 4.0",
    "artist": "Alex brollo"
  },
  {
    "usedFor": "Hoof Nippers",
    "file": "p-ls-615.jpg",
    "title": "HoofNippers",
    "page": "https://commons.wikimedia.org/wiki/File:HoofNippers.jpg",
    "license": "CC BY 2.0",
    "artist": "Belinda Hankins Miller from U.S.A."
  },
  {
    "usedFor": "Hoof Rasp",
    "file": "p-ls-630.jpg",
    "title": "File:HoofRasp",
    "page": "https://commons.wikimedia.org/wiki/File:HoofRasp.jpg",
    "license": "CC BY 2.0",
    "artist": "Belinda Hankins Miller from U.S.A."
  },
  {
    "usedFor": "Cuticle Nipper",
    "file": "p-bt-701.jpg",
    "title": "Cuticle nipper stainless steel",
    "page": "https://commons.wikimedia.org/wiki/File:Cuticle_nipper_stainless_steel.JPG",
    "license": "Public domain",
    "artist": "Сергей Касиба"
  },
  {
    "usedFor": "Slant Tweezer",
    "file": "p-bt-730.jpg",
    "title": "Tweezers made of martensitic stainless steel JIS SUS410",
    "page": "https://commons.wikimedia.org/wiki/File:Tweezers_made_of_martensitic_stainless_steel_JIS_SUS410.jpg",
    "license": "CC0",
    "artist": "Yapparina"
  },
  {
    "usedFor": "Hairdressing Scissors",
    "file": "p-br-801.jpg",
    "title": "Hair Cutting Scissors",
    "page": "https://commons.wikimedia.org/wiki/File:Hair_Cutting_Scissors.jpg",
    "license": "CC BY-SA 3.0",
    "artist": "Stilfehler"
  },
  {
    "usedFor": "Thinning Scissors",
    "file": "p-br-810.jpg",
    "title": "Hair texturizing shears",
    "page": "https://commons.wikimedia.org/wiki/File:Hair_texturizing_shears.jpg",
    "license": "CC BY-SA 4.0",
    "artist": "Gaurav Dhwaj Khadka"
  },
  {
    "usedFor": "General Surgical department",
    "file": "c-general-surgical.jpg",
    "title": "File:Surgical instruments 10",
    "page": "https://commons.wikimedia.org/wiki/File:Surgical_instruments_10.JPG",
    "license": "CC0",
    "artist": "آرمین"
  },
  {
    "usedFor": "Dental department",
    "file": "c-dental.jpg",
    "title": "File:Set of dental tools and instruments on a table in a clinic during a procedure",
    "page": "https://commons.wikimedia.org/wiki/File:Set_of_dental_tools_and_instruments_on_a_table_in_a_clinic_during_a_procedure.jpg",
    "license": "CC BY 2.0",
    "artist": "Shixart1985"
  },
  {
    "usedFor": "Orthopedic department",
    "file": "c-orthopedic.jpg",
    "title": "File:OrthopedicHammers",
    "page": "https://commons.wikimedia.org/wiki/File:OrthopedicHammers.jpg",
    "license": "CC BY-SA 4.0",
    "artist": "PeterEasthope"
  },
  {
    "usedFor": "Gynecology department",
    "file": "c-gynecology-obstetrics.jpg",
    "title": "Sim's double-bladed vaginal speculum",
    "page": "https://commons.wikimedia.org/wiki/File:Sim%27s_double-bladed_vaginal_speculum.jpg",
    "license": "CC BY-SA 4.0",
    "artist": "Sarindam7"
  },
  {
    "usedFor": "Veterinary department",
    "file": "c-veterinary.jpg",
    "title": "File:Veterinary instruments",
    "page": "https://commons.wikimedia.org/wiki/File:Veterinary_instruments.JPG",
    "license": "CC BY-SA 3.0",
    "artist": "Sujalajus"
  },
  {
    "usedFor": "Livestock & Equine department",
    "file": "c-livestock-equine.jpg",
    "title": "File:Farrier Winthrop Washington",
    "page": "https://commons.wikimedia.org/wiki/File:Farrier_Winthrop_Washington.jpg",
    "license": "CC0",
    "artist": "Guywelch2000"
  },
  {
    "usedFor": "Beauty & Manicure department",
    "file": "c-beauty-manicure.jpg",
    "title": "File:Nail-clippers-variety",
    "page": "https://commons.wikimedia.org/wiki/File:Nail-clippers-variety.jpg",
    "license": "Public domain",
    "artist": "Evan-Amos"
  },
  {
    "usedFor": "Barber department",
    "file": "c-barber-hairdressing.jpg",
    "title": "File:The Village Barber Interior",
    "page": "https://commons.wikimedia.org/wiki/File:The_Village_Barber_Interior.jpg",
    "license": "CC BY 4.0",
    "artist": "Tessa Bury"
  },
  {
    "usedFor": "Home page background",
    "file": "s-hero.jpg",
    "title": "File:Surgical Instruments 01",
    "page": "https://commons.wikimedia.org/wiki/File:Surgical_Instruments_01.jpg",
    "license": "CC0",
    "artist": "آرمین"
  },
  {
    "usedFor": "About page",
    "file": "s-about.jpg",
    "title": "File:Surgical instruments 08",
    "page": "https://commons.wikimedia.org/wiki/File:Surgical_instruments_08.JPG",
    "license": "CC0",
    "artist": "آرمین"
  },
  {
    "usedFor": "Home page: manufacturing",
    "file": "s-workshop.jpg",
    "title": "File:Metal.grind.cutting",
    "page": "https://commons.wikimedia.org/wiki/File:Metal.grind.cutting.JPG",
    "license": "CC BY 3.0",
    "artist": "Hafiz n"
  },
  {
    "usedFor": "Link preview image",
    "file": "og.jpg",
    "title": "File:Surgical instruments 15",
    "page": "https://commons.wikimedia.org/wiki/File:Surgical_instruments_15.jpg",
    "license": "CC0",
    "artist": "آرمین"
  }
];
