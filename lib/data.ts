// All site content in one place. Facts here come from SurgiCore International's own
// published website and catalogue (November 2026).

export const SITE = {
  name: "SurgiCore International",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.surgicoreinternational.com",
  tagline: "A trusted manufacturer and global supplier of high-quality surgical, dental and veterinary instruments.",
  phone: "+92 308 5430325",
  phoneLink: "+923085430325",
  whatsapp: "923085430325",
  email: "admin@surgicoreinternational.com",
  catalogue: {
    href: "/catalogue/surgicore-instrument-catalogue-2026.pdf",
    size: "2.6 MB",
    pages: 9,
    updated: "November 2026",
  },
};

/** Indexing is switched on only for the official domain (set NEXT_PUBLIC_SITE_LIVE=true there). */
export const IS_LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export type Department = {
  code: string;
  slug: string;
  name: string;
  short: string;
  audience: string;
  blurb: string;
  image: string;
};

export type Family = {
  code: string;
  dept: string; // department code
  name: string;
  slug: string;
  summary: string;
};

export const DEPARTMENTS: Department[] = [
  { code: "CAT-001", slug: "general-surgical-instruments", name: "General surgical instruments", short: "General Surgical",
    audience: "Hospitals, surgical centres and clinics",
    blurb: "Scissors, forceps, needle holders, hemostats, clamps, retractors and dissecting instruments for general surgery.",
    image: "/images/departments/general-surgical.jpg" },
  { code: "CAT-002", slug: "dental-instruments", name: "Dental instruments", short: "Dental",
    audience: "Dental practices and clinics",
    blurb: "Tooth-extraction forceps, elevators, scalers, curettes and examination instruments.",
    image: "/images/departments/dental.jpg" },
  { code: "CAT-003", slug: "orthopedic-instruments", name: "Orthopedic instruments", short: "Orthopedic",
    audience: "Orthopedic surgeons and theatres",
    blurb: "Bone cutters, bone-holding forceps, osteotomes, chisels, retractors and surgical mallets.",
    image: "/images/departments/orthopedic.jpg" },
  { code: "CAT-004", slug: "gynecological-and-obstetric-instruments", name: "Gynecological and obstetric instruments", short: "Gynecology & Obstetrics",
    audience: "Gynecology and maternity services",
    blurb: "Vaginal speculums, uterine and cervical forceps, and obstetric instruments.",
    image: "/images/departments/gynecology-obstetrics.jpg" },
  { code: "CAT-005", slug: "veterinary-surgical-instruments", name: "Veterinary surgical instruments", short: "Veterinary Surgical",
    audience: "Veterinary practices and animal hospitals",
    blurb: "Animal surgery kits, spay and neuter instruments, castration tools, tissue forceps, scissors and retractors.",
    image: "/images/departments/veterinary.jpg" },
  { code: "CAT-006", slug: "livestock-and-equine-instruments", name: "Livestock and equine instruments", short: "Livestock & Equine",
    audience: "Farms, farriers and equine professionals",
    blurb: "Hoof-care tools, emasculators, veterinary obstetric instruments and selected cattle and horse-care tools.",
    image: "/images/departments/livestock-equine.jpg" },
  { code: "CAT-007", slug: "beauty-manicure-and-pedicure-instruments", name: "Beauty, manicure and pedicure instruments", short: "Beauty, Manicure & Pedicure",
    audience: "Salons, nail technicians and beauty brands",
    blurb: "Nail clippers, cuticle nippers and pushers, manicure scissors, tweezers and pedicure tools.",
    image: "/images/departments/beauty-manicure.jpg" },
  { code: "CAT-008", slug: "barbering-and-hairdressing-tools", name: "Barbering and hairdressing tools", short: "Barbering & Hairdressing",
    audience: "Barbers, stylists and grooming brands",
    blurb: "Hair-cutting scissors, thinning shears, straight razors and grooming tools.",
    image: "/images/departments/barber-hairdressing.jpg" },
];

const F = (code: string, dept: string, name: string, slug: string, summary: string): Family => ({ code, dept, name, slug, summary });

export const FAMILIES: Family[] = [
  F("SUB-0001", "CAT-001", "Scissors and forceps", "scissors-and-forceps",
    "Surgical scissors and forceps for cutting, dissecting and grasping tissue in general surgery."),
  F("SUB-0002", "CAT-001", "Needle holders", "needle-holders",
    "Needle holders for controlled handling of surgical needles during suturing."),
  F("SUB-0003", "CAT-001", "Hemostats and clamps", "hemostats-and-clamps",
    "Hemostats and clamps for controlled clamping and holding in general surgery."),
  F("SUB-0004", "CAT-001", "Retractors and dissecting instruments", "retractors-and-dissecting-instruments",
    "Retractors and dissecting instruments for tissue exposure and surgical dissection."),
  F("SUB-0005", "CAT-002", "Tooth-extraction forceps", "tooth-extraction-forceps",
    "Tooth-extraction forceps in patterns for upper and lower teeth and roots."),
  F("SUB-0006", "CAT-002", "Dental elevators", "dental-elevators",
    "Dental elevators for tooth and root elevation, with patterns selected for the intended dental procedure."),
  F("SUB-0007", "CAT-002", "Scalers and curettes", "scalers-and-curettes",
    "Scalers and curettes for professional dental scaling and periodontal instrumentation."),
  F("SUB-0008", "CAT-002", "Dental examination instruments", "dental-examination-instruments",
    "Dental examination instruments for professional oral examination and diagnostic assessment."),
  F("SUB-0009", "CAT-003", "Bone cutters", "bone-cutters",
    "Bone cutters for orthopedic instrument requirements, with cutting patterns selected for the intended application."),
  F("SUB-0010", "CAT-003", "Bone-holding forceps", "bone-holding-forceps",
    "Bone-holding forceps for grasping and positioning bone during orthopedic procedures."),
  F("SUB-0011", "CAT-003", "Osteotomes and chisels", "osteotomes-and-chisels",
    "Osteotomes and chisels for orthopedic bone-cutting and shaping requirements."),
  F("SUB-0012", "CAT-003", "Orthopedic retractors", "orthopedic-retractors",
    "Orthopedic retractors for exposure of operative areas during orthopedic procedures."),
  F("SUB-0013", "CAT-003", "Surgical mallets", "surgical-mallets",
    "Surgical mallets for use with osteotomes, chisels and other orthopedic instruments."),
  F("SUB-0014", "CAT-004", "Vaginal speculums", "vaginal-speculums",
    "Vaginal speculums for gynecological examination and procedures."),
  F("SUB-0015", "CAT-004", "Uterine forceps", "uterine-forceps",
    "Uterine forceps for grasping and holding during gynecological procedures."),
  F("SUB-0016", "CAT-004", "Cervical forceps", "cervical-forceps",
    "Cervical forceps for professional gynecological instrument requirements."),
  F("SUB-0017", "CAT-004", "Obstetric instruments", "obstetric-instruments",
    "Obstetric instruments for professional maternity and delivery instrument requirements."),
  F("SUB-0018", "CAT-005", "Animal surgery kits", "animal-surgery-kits",
    "Animal surgery kits configured around the requirements of a veterinary procedure."),
  F("SUB-0019", "CAT-005", "Spay/neuter instruments", "spay-neuter-instruments",
    "Spay and neuter instruments for routine veterinary sterilisation procedures."),
  F("SUB-0020", "CAT-005", "Castration tools", "castration-tools",
    "Castration tools for veterinary instrument requirements, selected for the animal and intended procedure."),
  F("SUB-0021", "CAT-005", "Tissue forceps", "tissue-forceps",
    "Tissue forceps for grasping and holding tissue in veterinary surgery."),
  F("SUB-0022", "CAT-005", "Veterinary scissors", "veterinary-scissors",
    "Veterinary scissors for cutting and dissection in animal surgery."),
  F("SUB-0023", "CAT-005", "Animal retractors", "animal-retractors",
    "Animal retractors for surgical exposure in veterinary procedures."),
  F("SUB-0024", "CAT-006", "Hoof-care tools", "hoof-care-tools",
    "Hoof-care tools for professional livestock and equine hoof maintenance."),
  F("SUB-0025", "CAT-006", "Emasculators", "emasculators",
    "Emasculators for veterinary instrument requirements in livestock and equine practice."),
  F("SUB-0026", "CAT-006", "Selected cattle and horse-care tools", "selected-cattle-and-horse-care-tools",
    "Selected care tools for cattle and horses, for grooming and routine animal care."),
  F("SUB-0027", "CAT-006", "Veterinary obstetric instruments", "veterinary-obstetric-instruments",
    "Veterinary obstetric instruments for assisting delivery in livestock."),
  F("SUB-0028", "CAT-007", "Nail clippers", "nail-clippers",
    "Nail clippers in patterns for manicure, pedicure and professional nail-care requirements."),
  F("SUB-0029", "CAT-007", "Cuticle nippers", "cuticle-nippers",
    "Cuticle nippers for detailed cuticle trimming in professional nail-care services."),
  F("SUB-0030", "CAT-007", "Manicure scissors", "manicure-scissors",
    "Manicure scissors for precise nail and cuticle grooming requirements."),
  F("SUB-0031", "CAT-007", "Tweezers", "tweezers",
    "Tweezers in precision patterns for beauty, grooming and personal-care requirements."),
  F("SUB-0032", "CAT-007", "Cuticle pushers", "cuticle-pushers",
    "Cuticle pushers for nail preparation and cuticle-care requirements."),
  F("SUB-0033", "CAT-007", "Pedicure tools", "pedicure-tools",
    "Pedicure tools for professional foot and toenail-care services."),
  F("SUB-0034", "CAT-008", "Hair-cutting scissors", "hair-cutting-scissors",
    "Hair-cutting scissors for professional barbering and hairdressing requirements."),
  F("SUB-0035", "CAT-008", "Thinning shears", "thinning-shears",
    "Thinning shears for texturising and blending in professional barbering and hairdressing."),
  F("SUB-0036", "CAT-008", "Straight razors", "straight-razors",
    "Straight razors for professional shaving, outlining and barbering work."),
  F("SUB-0037", "CAT-008", "Grooming tools", "grooming-tools",
    "Grooming tools for barbering, hairdressing and personal-care instrument requirements."),
];

export const FEATURED = ["SUB-0001", "SUB-0002", "SUB-0005", "SUB-0009", "SUB-0014", "SUB-0018", "SUB-0029", "SUB-0034"];

export const deptByCode = (code: string) => DEPARTMENTS.find((d) => d.code === code)!;
export const deptBySlug = (slug: string) => DEPARTMENTS.find((d) => d.slug === slug);
export const familiesIn = (deptCode: string) => FAMILIES.filter((f) => f.dept === deptCode);
export const familyBy = (deptSlug: string, slug: string) => {
  const d = deptBySlug(deptSlug);
  return d ? FAMILIES.find((f) => f.dept === d.code && f.slug === slug) : undefined;
};
export const familyUrl = (f: Family) => `/products/${deptByCode(f.dept).slug}/${f.slug}`;
export const familyImage = (f: Family) => `/images/families/${f.code.toLowerCase()}.jpg`;
export const waLink = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const mailLink = (subject: string, body: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
