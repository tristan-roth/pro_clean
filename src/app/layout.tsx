import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { CITIES, COMPANY, HOURS } from "@/lib/services";
import SmoothScroll from "@/components/fx/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://proclean-auto-textil.fr";
const DESCRIPTION =
  "Nettoyage de canapés, tapis, matelas et detailing intérieur de véhicules à domicile à Liffol-le-Grand, Neufchâteau et dans toutes les Vosges et la Haute-Marne. Injection-extraction, produits professionnels, tarifs dès 39 €.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name} — Nettoyage & detailing à domicile, Vosges & Haute-Marne`,
    template: `%s | ${COMPANY.name}`,
  },
  description: DESCRIPTION,
  keywords: [
    "nettoyage canapé",
    "nettoyage tapis",
    "nettoyage matelas",
    "detailing intérieur voiture",
    "nettoyage voiture à domicile",
    "injection extraction",
    "Vosges",
    "Haute-Marne",
    "Liffol-le-Grand",
    "Neufchâteau",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${COMPANY.name} — L'exigence du propre, chez vous`,
    description: DESCRIPTION,
    url: "/",
    siteName: COMPANY.name,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} — L'exigence du propre, chez vous`,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#F5F3EE", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: COMPANY.name,
  url: SITE_URL,
  description: DESCRIPTION,
  founder: { "@type": "Person", name: COMPANY.founder },
  telephone: "+33786762448",
  email: COMPANY.email,
  image: `${SITE_URL}/opengraph-image`,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Liffol-le-Grand",
    postalCode: "88350",
    addressRegion: "Grand Est",
    addressCountry: "FR",
  },
  areaServed: CITIES.map((c) => ({ "@type": "City", name: c.name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: HOURS.open,
      closes: HOURS.close,
    },
  ],
  sameAs: Object.values(COMPANY.socials),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
