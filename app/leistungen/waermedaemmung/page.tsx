import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Wärmedämmung | LOEWE Meister. Hand. Werk.",
  description:
    "Effizient heizen = effizient dämmen: Fassadendämmung, Dachbodendämmung und Förderungsberatung von LOEWE Meister. Hand. Werk.",
};

export default function WaermedaemmungPage() {
  return <>
    <main>
      <PageHero
        left="Wir machen warm ums Herz"
        title="Wärmedämmung"
        right="Professionelle Wärmedämmung & mehr"
        image="/images/leistungen/waermedaemmung.webp"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Effizient heizen = <br />effizient dämmen</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Energie zu sparen und eingesetzte Energie effizient zu nutzen, ist vor dem Hintergrund steigender Energiekosten und notwendigem Umwelt- und Klimaschutz unerlässlich. Da Heizenergie meist über die Hälfte des gesamten Energieverbrauchs eines Haushalts ausmacht, sollte die erzeugte Wärme auch optimal genutzt werden.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Voraussetzung dafür ist eine gute Wärmedämmung, die an der Außenfassade oder als Innendämmung realisiert werden kann.</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Unsere Leistungen für Wärmedämmung</h2>
            <div className="service-grid">
              <ServiceBox
                title="Fassadendämmung"
                body={`Neben einer ansprechenden Optik muss eine moderne Fassadendämmung viele weitere Anforderungen erfüllen. Dabei kommt es insbesondere auf die individuelle Passgenauigkeit des Systems auf die jeweilige Fassade an.

Wir berücksichtigen bei der Konzeption des Dämmsystems alle wichtigen Faktoren, wie die Art der Sockeldämmung, Beschaffenheit der Fassade und weitere Gesichtspunkte.`}
                image="/images/leistungen/waermedaemmung-fassaden.jpg"
                alt="Eine Fassade wird gedämmt."
              />
              <ServiceBox
                title="Dachbodendämmung"
                body={`Bis zu 50 % der Heizenergie können bei ungedämmten Dächern bzw. Dachböden verloren gehen, da Wärme naturgemäß nach oben steigt. Eine einfache und sehr effektive Maßnahme stellt daher die Dämmung des Dachbodens dar.

Dabei werden Dämmplatten direkt auf die Betondecke bzw. Holzbalkenlage angebracht und schließen damit die Wärmebrücke.`}
                image="/images/leistungen/waermedaemmung-dachboden.jpg"
                alt="Dämmplatten auf einem Dachboden."
              />
              <ServiceBox
                title="Förderungsberatung"
                body={`Ob Neubau oder Sanierung und Modernisierung im Bestand – bundesweit existieren zahlreiche Förderprogramme von Bund, Ländern und Kommunen zur Wärmedämmung verschiedener privater und gewerblicher Gebäudetypen.

Wir beraten Sie gerne zu den verschiedenen Möglichkeiten der Förderung und schauen, welche Lösung zu Ihrer Situation passt.`}
                image="/images/leistungen/waermedaemmung-foerderung.jpg"
                alt="Eine Beratung zu Fördermöglichkeiten."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
