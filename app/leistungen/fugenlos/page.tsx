import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Fugenlos | LOEWE Meister. Hand. Werk.",
  description:
    "Fugenlose Badezimmer: eine einzigartige Kombination aus Eleganz, Funktionalität und Komfort. Design und Planung, Aufbringung sowie Reinigung und Pflege aus einer Hand.",
};

export default function FugenlosPage() {
  return <>
    <main>
      <PageHero
        left="Fugenlos. Makellos."
        title="Grenzenlos."
        right="Die Welt fugenloser Badezimmer"
        image="/images/leistungen/fugenlos.jpeg"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Nahtlose Schönheit <br />für Ihr Badezimmer</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Fugenlos – dieses Prädikat verspricht eine einzigartige Kombination aus Eleganz, Funktionalität und Komfort. Der nahtlose Ansatz verwandelt Badezimmer in einen Hingucker, der ein zeitloses Design spielend leicht mit Robustheit verbindet.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Dank der unendlichen Gestaltungsmöglichkeiten in Form, Farbe und Struktur kommt auch die Individualität nicht zu kurz. Auf Wunsch verleihen wir Ihrem Badezimmer den persönlichen Touch, den es so kein zweites Mal gibt.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Dabei bieten fugenlose Oberflächen nicht nur optische Vorteile. Sie beugen Schimmel vor und sind dank ihrer einfachen Reinigung eine hygienische Lösung, die Ihr Badezimmer in ein echtes Unikat verwandeln werden.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Dank unserer jahrelangen Erfahrung in der Planung, Konstruktion und der Pflege fugenloser Badezimmer wissen wir ganz genau, worauf es ankommt.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Das Ergebnis: moderne Räume, die Ihrem Zuhause einen Hauch von Luxus verleihen.</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Unsere Leistungen für fugenlose Oberflächen</h2>
            <div className="service-grid">
              <ServiceBox
                title="Design und Planung"
                body="Der Schritt zum fugenlosen Raum beginnt bei der Planung. Gemeinsam mit Ihnen entwerfen wir ein Design, dass Ihren Vorstellungen entspricht."
                image="/images/leistungen/fugenlos-planung.jpg"
                alt="Ein Foto zeigt die Planung eines fugenlosen Badezimmers."
              />
              <ServiceBox
                title="Aufbringung"
                body="Dank unserer jahrelangen Erfahrung bringen wir fugenlose Oberflächen in Rekordzeit auf. Unsere Arbeit lässt keine Fragen offen, damit Sie Ihre neuen Innenräume problemlos genießen können."
                image="/images/leistungen/fugenlos-installation.jpg"
                alt="Ein Mann bringt eine fugenlose Oberfläche auf."
              />
              <ServiceBox
                title="Reinigung und Pflege"
                body="Reinigung und eine Erneuerung der Oberflächen gehören ebenfalls zu unserem Angebot. Falls gewünscht, können Ihre Räume auch in anderen Farbtönen überarbeitet werden."
                image="/images/leistungen/fugenlos-pflege.jpg"
                alt="Eine fugenlose Oberfläche wird gereinigt."
              />
            </div>
          </div>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Warum Fugenlos? Ihre Vorteile</h2>
            <div className="service-grid">
              <ServiceBox
                title="Hygiene"
                body="Fugenlose Oberflächen beugen aktiv der Bildung von Schimmel vor. Da sich kein Wasser in den Fugen sammeln kann, müssen Sie sich keine Gedanken über Schimmelpilze und andere Gefahren machen."
              />
              <ServiceBox
                title="Einfache Pflege"
                body="Dank der fugenlosen Oberflächen gestaltet sich die Reinigung besonders einfach. Wasser, Verunreinigungen und andere Schönheitsmakel lassen sich denkbar einfach entfernen."
              />
              <ServiceBox
                title="Zeitloses Design"
                body="Mit fugenlosen Oberflächen verpassen Sie Ihren Räumen einen zeitlosen Look, der Sie und Ihre Gäste sprachlos macht. Genießen Sie Ihr Badezimmer und verwandeln Sie es in ein echtes Unikat."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
