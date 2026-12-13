import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Böden | LOEWE Meister. Hand. Werk.",
  description:
    "Bodenverlegearbeiten, Bodenbeschichtungen und mehr: Wir verlegen Laminat, Teppich, PVC und Parkett und bieten Imprägnierungen, Versiegelungen und Beschichtungen an.",
};

export default function BoedenPage() {
  return <>
    <main>
      <PageHero
        left="Das Fundament"
        title="Böden"
        right="für Ihr Zuhause"
        image="/images/leistungen/boeden.webp"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Alles beginnt <br />mit dem Boden</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Was wäre ein Raum schon ohne den passenden Boden? Der Stil und die Struktur jedes Raumes werden maßgeblich durch den Boden bestimmt. Dabei ist aber nicht nur ein Auge für passende Optik gefragt; auch ein fundiertes Fachwissen über die Wirkung verschiedener Materialien und Verfahrenstechniken ist wichtig.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Die Experten von Loewe Hand. Werk. begleiten Sie auf Ihrem Weg zum perfekten Boden. Von der fachkundigen Beratung zu verschiedenen Bodenarten über die Verlegearbeiten bis zur Pflege stehen wir Ihnen zur Seite.</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Unsere Bodenarbeiten</h2>
            <div className="service-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <ServiceBox
                title="Bodenverlegearbeiten"
                body={`Der passende Boden bildet den Grund für Ihren Raum. Daher ist die Wahl des passenden Materials ebenso entscheidend, wie ein fachgerechtes Verlegen des Bodens.

Wir führen alle Bodenverlegearbeiten für Sie durch! Bei der Renovierung von Wänden und Decken ist meist auch eine Sanierung des Bodens sinnvoll. Wir verlegen fachkundig Laminat, Teppich, PVC und Parkett.`}
                image="/images/leistungen/boden-verlegearbeiten.jpg"
                alt="Das Team von LOEWE Meister. Hand. Werk. beim Verlegen eines Bodens."
              />
              <ServiceBox
                title="Bodenbeschichtungen"
                body={`Bodenbeschichtungen kommen beispielsweise in Garagen und Kellern, auf Balkonen oder auf Betonböden zum Einsatz und müssen viele verschiedene Funktionen erfüllen.

Neben einem ansprechenden Aussehen müssen die chemische und mechanische Widerstandsfähigkeit sowie die Sicherheit gewährleistet sein. Wir bieten Imprägnierungen, Versiegelungen und Beschichtungen an.`}
                image="/images/leistungen/boden-beschichtung.jpg"
                alt="Ein Mitarbeiter von LOEWE Meister. Hand. Werk. bringt eine Bodenbeschichtung auf."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
