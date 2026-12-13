import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Trockenbau | LOEWE Meister. Hand. Werk.",
  description:
    "Mit Trockenbau günstig und schnell mehr Raum schaffen: Zwischenwände, Deckenkonstruktionen und Böden – kostensparend, flexibel und komfortabel.",
};

export default function TrockenbauPage() {
  return <>
    <main>
      <PageHero
        left="Wir machen Platz für Ihre Träume"
        title="Trockenbau"
        right="Günstig und schnell mehr Raum schaffen"
        image="/images/leistungen/trockenbau.webp"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Flexible Lösungen <br />für Ihr Zuhause</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Trockenbau beschreibt die Anfertigung von Raumkonstruktionen aus nichttragenden plattenförmigen Bauteilen. Dabei entstehen durch das Zusammenfügen von industriell hergestellten Fertigteilen raumbegrenzende Zwischenwände, Deckenkonstruktionen und Böden.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Verbunden werden die einzelnen Elemente durch Kleben, Stecken, Schrauben oder Nageln. Gegenüber der massiven Bauweise mit wasserhaltigen Baustoffen wie Zement und Mörtel ist die Innengestaltung in Trockenbauweise bedeutend kostengünstiger, zeitsparender und sauberer!</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Die Vorteile von Trockenbau</h2>
            <div className="service-grid">
              <ServiceBox
                title="Kostensparend"
                body="Gipskarton ist als Material deutlich günstiger als Beton. Dadurch sparen Sie Kosten bei der Konzeption und beim Bauen der Räume."
              />
              <ServiceBox
                title="Flexibel"
                body="Platten aus Gipskarton eröffnen fast unbegrenzte Möglichkeiten bei der Innengestaltung. Lassen Sie Ihrer – und unserer – Kreativität freien Lauf, und erschaffen Sie einzigartige Räume."
              />
              <ServiceBox
                title="Komfort"
                body="Auch beim Trockenbau müssen Sie keine Abstriche bei der Wärmedämmung machen. Dadurch bleibt der gleiche Komfort erhalten, den Sie aus dem Rest Ihres Hauses kennen."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
