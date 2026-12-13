import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Fassadenarbeiten | LOEWE Meister. Hand. Werk.",
  description:
    "Außenputz, Betonschutz & Sanierung sowie Schutzanstriche: Wir sorgen dafür, dass Ihr Zuhause innen und außen keine Wünsche offen lässt.",
};

export default function FassadenarbeitenPage() {
  return <>
    <main>
      <PageHero
        left="Nicht nur das Innere zählt"
        title="Fassaden"
        right="Unsere Leistungen für Fassaden"
        image="/images/leistungen/fassadenarbeiten.webp"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Wahre Schönheit, <br />innen und außen</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Die Fassade ist wie eine Visitenkarte für Ihr Zuhause. Noch bevor Besucher Ihre wunderschönen Innenräume bestaunen können, fällt der Blick auf Ihre Fassade.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Wir bieten Ihnen umfangreiche Leistungen rund um Ihre Fassade an. Vom Außenputz bis zu den passenden Schutzanstrichen sorgen wir dafür, dass Ihr Zuhause innen und außen keine Wünsche offen lässt.</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Unsere Leistungen für Fassaden</h2>
            <div className="service-grid">
              <ServiceBox
                title="Außenputz"
                body="Die richtige Wahl sowie eine akkurate Verarbeitung des Außenputzes ist entscheidend für das Aussehen, den Witterungsschutz und die mechanische Belastung eines Gebäudes. Mit der richtigen Farbkombination können Sie Ihre Fassade außerdem individuell gestalten und zu einem angenehmen Wohnklima beitragen."
                image="/images/leistungen/fassaden-aussenputz.jpg"
                alt="Eine frisch verputzte Hausfassade."
              />
              <ServiceBox
                title="Betonschutz & Sanierung"
                body="Betonoberflächen und erdberührte Betonbauteile sollten regelmäßig mit Spezialanstrichen behandelt und imprägniert werden. Bereits bestehende Risse und Hohlräume sollten umgehend verfüllt werden, um erst gar keine größeren Schäden entstehen zu lassen. Wir beraten Sie gerne hinsichtlich sinnvoller Schutzmaßnahmen für Betonflächen."
                image="/images/leistungen/fassaden-betonschutz.jpg"
                alt="Eine Betonoberfläche wird mit einem Schutzanstrich behandelt."
              />
              <ServiceBox
                title="Schutzanstriche"
                body="Besonders exponierte Fassadenoberflächen und Betonoberflächen benötigen regelmäßige Reinigungen sowie spezielle Schutzanstriche, um langfristig gegen die zersetzende Wirkung von Wind und Wetter, Algen, Pilzen usw. bestehen zu können. Wir beraten Sie gerne bei der Wahl der richtigen Schutzmaßnahmen."
                image="/images/leistungen/fassaden-schutzanstriche.jpg"
                alt="Eine Fassade erhält einen Schutzanstrich."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
