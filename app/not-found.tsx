import type { Metadata } from "next";
import Link from "next/link";
import RevealLetters from "@/app/components/RevealLetters";
import Button from "@/app/components/buttons/Button";
import DarkNav from "@/app/components/DarkNav";

export const metadata: Metadata = {
  title: "Seite nicht gefunden | LOEWE Meister. Hand. Werk.",
  description: "Die angeforderte Seite existiert nicht oder wurde verschoben.",
};

const links = [
  { label: "Leistungen", href: "/leistungen", text: "Alles auf einen Blick" },
  { label: "Referenzen", href: "/referenzen", text: "Ausgewählte Projekte" },
  { label: "Farbfächer", href: "/farbfaecher", text: "Finden Sie Ihre Wunschfarbe" },
  { label: "Kontakt", href: "/kontakt", text: "Wir sind für Sie da" },
];

export default function NotFound() {
  return (
    <main>
      <DarkNav />
      <section className="section-default notfound">
        <div className="hero-content max-800">
          <div className="line"></div>
          {/* Animation startet beim Laden (nicht erst im Viewport), damit die Überschrift immer erscheint */}
          <h1 className="notfound-title">
            <RevealLetters text="Hier fehlt wohl" className="h1" revealOnView={false} charDelay={0.03} duration={0.45} initialY={8} />
            <RevealLetters text="noch der letzte Anstrich" className="h1" revealOnView={false} charDelay={0.03} duration={0.45} initialY={8} delay={0.35} />
          </h1>
          <div className="line"></div>
        </div>

        <div className="notfound-fade" style={{ animationDelay: "0.6s" }}>
          <p className="notfound-code">Fehler 404 – Seite nicht gefunden</p>
          <p style={{ marginTop: 24, maxWidth: 640, textAlign: "center" }}>
            Die Seite, die Sie suchen, gibt es leider nicht – vielleicht wurde sie verschoben oder die Adresse
            hat sich vertippt. Kein Grund zur Sorge: Von hier aus geht es ganz einfach weiter.
          </p>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
            <Button label="Zur Startseite" link="/" />
          </div>
        </div>

        <nav className="notfound-links notfound-fade" style={{ animationDelay: "0.8s" }} aria-label="Beliebte Seiten">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="notfound-link">
              <span className="notfound-link-title">{l.label}</span>
              <span className="notfound-link-text">{l.text}</span>
              <span className="notfound-link-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
