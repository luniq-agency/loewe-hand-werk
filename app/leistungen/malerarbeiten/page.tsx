import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Malerarbeiten | LOEWE Meister. Hand. Werk.",
  description:
    "LOEWE Hand. Werk. ist Ihr Maler in Reutlingen: Malerarbeiten, Tapezieren, Lackieren & Lasieren, Innenputz, Akustikbeläge und Komplettrenovierungen.",
};

export default function MalerarbeitenPage() {
  return <>
    <main>
      <PageHero
        left="Wir bringen"
        title="Farbe"
        right="ins Leben"
        image="/images/leistungen/malerarbeiten.jpeg"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Wir setzen Akzente</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Loewe Hand. Werk. ist Ihr Maler in Reutlingen und Umgebung. Unser Motto, KREATIV. NACHHALTIG. ANREGEND., bringen wir mit unseren Malerleistungen auch in Ihr Zuhause.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Unsere Leistungen gehen dabei weit über klassische Malerarbeiten hinaus. Ob Tapezieren, Lackieren, Verputzen oder das Verlegen von Akustikbelägen – Loewe Hand. Werk. ist Ihr Partner für anspruchsvolle Arbeiten.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Dabei profitieren Sie von unserer jahrelangen Expertise. Unser Team weiß genau, worauf es ankommt, und liefert einwandfreie Arbeit.</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Unsere Malerleistungen</h2>
            <div className="service-grid">
              <ServiceBox
                title="Malerarbeiten"
                body={`Im Vorfeld der Malerarbeiten beraten wir Sie gerne, wie sich gewünschte Farbwirkungen erzielen lassen und welche Farben sich dafür eignen.

Neben der Wahl des Farbtons informieren wir Sie umfassend über die Eigenschaften der verwendeten Farbe (z.B. Witterungsbeständigkeit, Abriebfestigkeit etc.), damit Sie lange Freude an Ihrem neuen Anstrich haben.`}
                image="/images/leistungen/malerarbeiten-malen.jpg"
                alt="Ein Maler streicht eine Wand."
              />
              <ServiceBox
                title="Tapezierarbeiten"
                body={`Wir bieten Ihnen einen Rundum-Service bei der Neutapezierung Ihrer Wände – von der Tapetenauswahl über das fachkundige Entfernen alter Tapeten hin zu Grundierungs-, Putz- und Spachtelarbeiten sowie maßgenauem Aufbringen der neuen Tapeten.

Für aufregende Effekttapeten und weitere Schmucktechniken schauen Sie sich auch unsere Leistungen für dekorative Wandgestaltung an!`}
                image="/images/leistungen/malerarbeiten-tapezieren.jpg"
                alt="Eine Wand wird tapeziert."
              />
              <ServiceBox
                title="Lackieren & Lasieren"
                body={`Der Neugestaltung Ihrer Innen- und Außenräume sind keine Grenzen gesetzt, wenn Sie auch Ihre Fenster und Türen in das Farbkonzept integrieren.

Mit hochwertigen Lacken auf Holz, Kunststoff oder Metall strahlt ihre Küche, der Balkon oder die Fensterfront in neuem Glanz.`}
                image="/images/leistungen/malerarbeiten-lackieren.jpg"
                alt="Ein Fensterrahmen wird lackiert."
              />
              <ServiceBox
                title="Innenputzarbeiten"
                body={`Wir verputzen Ihre Wände – ob Neuverputzung oder Putzsanierung im Bestand. Wir bereiten Ihre Wände mit Gipsputz, Kalkputz, Lehmputz, Silikonputz oder Silikatputz vor.

Glatte Oberflächen und passgenaue Aussparungen für Anschlüsse sowie Fenster und Türen sind dabei selbstverständlich. Wir beraten Sie auch zu Wandbelägen für ein optimales Raumklima.`}
                image="/images/leistungen/malerarbeiten-innenputz.jpg"
                alt="Eine Innenwand wird verputzt."
              />
              <ServiceBox
                title="Akustikbeläge"
                body={`Schalldämmpaneele lassen sich auch nachträglich mit Klebetechniken auf unterschiedliche Untergründe (Mauerwerk, Holz, etc.) im Innen- und Außenbereich aufbringen.

Die Paneele bewirken eine deutliche Schallentkopplung und bieten einen idealen Untergrund für Putz und anschließendes Anstreichen oder Tapezieren.`}
                image="/images/leistungen/malerarbeiten-akustikbelaege.jpg"
                alt="Akustikpaneele an einer Wand."
              />
              <ServiceBox
                title="Renovierungen"
                body={`Sie möchten Ihr gesamtes Haus oder Ihre ganze Wohnung renovieren? Wir führen für Sie Komplettrenovierungen durch – und das mit System!

Angefangen bei der Farbwahl für die unterschiedlichen Räume in ansprechenden Farben, bis zu einer neuen Raumaufteilung und dem Innenausbau, sind wir Ihr fachkundiger Partner.`}
                image="/images/leistungen/malerarbeiten-renovierung.jpg"
                alt="Ein Raum während einer Renovierung."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
