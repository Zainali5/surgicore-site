import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ConceptBanner, Footer, Header, WhatsAppFab } from "@/components/site";
import { QuoteProvider } from "@/components/quote";
import { IS_LIVE, SITE } from "@/lib/data";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "SurgiCore International | Surgical, Dental & Veterinary Instruments Manufacturer",
    template: "%s | SurgiCore International",
  },
  description:
    "Manufacturer and exporter of surgical, dental, orthopedic, veterinary and beauty instruments. OEM and private label. Request a quotation with your product codes and quantities.",
  openGraph: { siteName: SITE.name, type: "website", images: ["/images/og.jpg"] },
  twitter: { card: "summary_large_image" },
  // The real domain must be indexable. Concept/preview deployments are kept out of Google
  // so they never compete with (or get mistaken for) the official site.
  robots: IS_LIVE ? { index: true, follow: true } : { index: false, follow: false },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  logo: `${SITE.url}/icon.svg`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <QuoteProvider>
          <a className="skip" href="#main">Skip to content</a>
          <ConceptBanner />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFab />
        </QuoteProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
