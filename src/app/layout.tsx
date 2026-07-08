import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import Navbar from "@/components/Navbar";
import ContactDock from "@/components/ContactDock";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const cormorant = Cormorant_Garamond({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://javib.es/tucho"),
  title: { default: "La Tucho · Cocina del Cantábrico en Santander", template: "%s · La Tucho" },
  description: "Pescados y mariscos del Cantábrico, carnes seleccionadas y postres caseros en Corbán, Santander.",
  openGraph: { title: "La Tucho · Santander", description: "Producto del Cantábrico, cocina honesta y sobremesas sin prisa.", images: ["/tucho/images/restaurant/exterior.jpg"], locale: "es_ES", type: "website" },
  icons: { icon: "/tucho/images/restaurant/logo.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#102c2a" };

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "La Tucho",
  url: "https://javib.es/tucho",
  telephone: "+34942336177",
  servesCuisine: ["Cántabra", "Pescados", "Mariscos"],
  address: { "@type": "PostalAddress", streetAddress: "C/ San Román, 12 · Barrio Corbán", postalCode: "39012", addressLocality: "Santander", addressRegion: "Cantabria", addressCountry: "ES" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <ClientProviders>
          <Navbar />
          {children}
          <ContactDock />
        </ClientProviders>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }} />
      </body>
    </html>
  );
}
