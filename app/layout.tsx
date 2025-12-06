import "./globals.css";
import type { Metadata } from "next";
import LenisProvider from "./components/LenisProvider";

export const metadata: Metadata = {
  title: "LOEWE Meister. Hand. Werk.",
  description: "LOEWE Meister. Hand. Werk. ist Ihr Partner für anspruchsvolle Arbeiten und Maler in Reutlingen. Wir liefern erstklassige Arbeit, die Ihre Räume in Unikate verwandelt.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" data-scroll-behavior="smooth">
      
      <body>
        <LenisProvider>
          {children}
          </LenisProvider>
        </body>
    </html>
  );
}
