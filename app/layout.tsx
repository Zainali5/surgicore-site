import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/header";
import { Footer, WhatsAppFab } from "@/components/site";
import { QuoteProvider } from "@/components/quote";
import { IS_LIVE, SITE } from "@/lib/data";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const display = Plus_Jakarta_Sans({ variable: "--font-display", subsets: ["latin"], weight: ["700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "SurgiCore International | Surgical, Dental & Veterinary Instruments",
    template: "%s | SurgiCore International",
  },
  description:
    "Manufacturer and global supplier of surgical, dental, orthopedic, gynecological, veterinary, beauty and barbering instruments. 37 instrument families across 8 departments. Request a quotation.",
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, type: "website", locale: "en", images: [{ url: "/images/og.jpg", width: 1200, height: 600 }] },
  twitter: { card: "summary_large_image" },
  // Search engines index the site only on the official domain (NEXT_PUBLIC_SITE_LIVE=true).
  robots: IS_LIVE ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0f2a4a" };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/images/logo-dark.png`,
  email: SITE.email,
  telephone: SITE.phone,
  description: SITE.tagline,
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: SITE.email, telephone: SITE.phone, availableLanguage: ["English"] }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body>
        <QuoteProvider>
          <a className="skip" href="#main">Skip to content</a>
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
