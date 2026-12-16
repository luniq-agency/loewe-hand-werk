import "./globals.css";
import type { Metadata } from "next";
import LenisProvider from "./components/LenisProvider";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { Poppins } from "next/font/google";
import Preloader, { preloaderScript } from "./components/Preloader";

const body = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"]
})

export const metadata: Metadata = {
  title: "LOEWE Meister. Hand. Werk.",
  description: "LOEWE Meister. Hand. Werk. ist Ihr Partner für anspruchsvolle Arbeiten und Maler in Reutlingen. Wir liefern erstklassige Arbeit, die Ihre Räume in Unikate verwandelt.",
};

// Wie bisher: im Entwicklungsmodus wird der Loader übersprungen
const showPreloader = process.env.NODE_ENV !== "development";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${body.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Wichtigste Schriften früh laden (Überschriften + Fließtext) */}
        <link rel="preload" href="/fonts/PoiretOne-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/poppins/Poppins-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {showPreloader && <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />}
      </head>
      <body>
        {showPreloader && <Preloader />}
        <LenisProvider>
          <Navbar />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
