import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./motion.css";
import { LanguageProvider } from "@/components/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  variable: "--body",
  weight: "100 900",
});
const serif = localFont({
  src: [
    {
      path: "./fonts/source-serif-4.woff2",
      style: "normal",
      weight: "200 900",
    },
    { path: "./fonts/italic.woff2", style: "italic", weight: "200 900" },
  ],
  variable: "--display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://javib.es/tucho"),
  title: {
    default: "La Tucho · Cocina del Cantábrico en Santander",
    template: "%s · La Tucho",
  },
  description:
    "Pescados y mariscos del Cantábrico, carnes seleccionadas y postres caseros en Corbán, Santander.",
  openGraph: {
    title: "La Tucho · Santander",
    description:
      "Producto del Cantábrico, cocina honesta y sobremesas sin prisa.",
    images: ["/tucho/images/restaurant/space-2.jpg"],
    locale: "es_ES",
    type: "website",
  },
  icons: { icon: "/tucho/images/restaurant/logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f9f4",
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "La Tucho",
  url: "https://javib.es/tucho",
  telephone: "+34942336177",
  servesCuisine: ["Cántabra", "Pescados", "Mariscos"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "C/ San Román, 12 · Barrio Corbán",
    postalCode: "39012",
    addressLocality: "Santander",
    addressRegion: "Cantabria",
    addressCountry: "ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
      </body>
    </html>
  );
}
