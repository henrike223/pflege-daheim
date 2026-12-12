import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { firma } from "@/content/site";

const rethink = localFont({
  src: "./fonts/rethink-sans-latin-wght-normal.woff2",
  variable: "--font-rethink",
  weight: "400 800",
  display: "swap",
});
const figtree = localFont({
  src: "./fonts/figtree-latin-wght-normal.woff2",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(firma.url),
  title: {
    default: "Pflege daHEIM | Ambulanter Pflegedienst in Ihlow, Aurich und Großefehn",
    template: "%s | Pflege daHEIM Ihlow",
  },
  description:
    "Ambulante Pflege in Ihlow, Aurich und Großefehn: Grundpflege, Behandlungspflege, Verhinderungspflege, Beratungsbesuche nach § 37.3 und Palliativpflege. 24-Stunden-Rufbereitschaft.",
  openGraph: { type: "website", locale: "de_DE", siteName: "Pflege daHEIM" },
  robots: { index: false, follow: false }, // Entwurf: erst nach Freigabe indexieren [TODO]
};

export const viewport: Viewport = { themeColor: "#B81B27" };

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  additionalType: "https://schema.org/HomeHealthCare",
  name: firma.name,
  url: firma.url,
  telephone: "+49 4929 909900",
  faxNumber: "+49 4929 909901",
  email: firma.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: firma.strasse,
    postalCode: firma.plz,
    addressLocality: firma.ort,
    addressCountry: "DE",
  },
  geo: { "@type": "GeoCoordinates", latitude: firma.geo.lat, longitude: firma.geo.lng },
  areaServed: firma.gebiet.map((o) => ({ "@type": "City", name: o })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:30",
    closes: "12:30",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${rethink.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      </head>
      <body>
        <a className="skip" href="#main">Zum Inhalt springen</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
