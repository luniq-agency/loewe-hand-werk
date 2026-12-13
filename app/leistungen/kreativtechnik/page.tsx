import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Kreativtechnik | LOEWE Meister. Hand. Werk.",
  description:
    "Effektbeschichtungen, Zierprofile, Wandbeläge und Schmucktechniken: Kreativtechniken für anspruchsvolle Innenräume.",
};

export default function KreativtechnikPage() {
  return <>
    <main>
      <PageHero
        left="Farben. Formen. Licht."
        title="Kreativtechnik"
        right="für anspruchsvolle Innenräume"
        image="/images/leistungen/kreativtechnik.webp"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Wenn Wände <br />sprechen könnten...</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">…würden Sie Ihnen ohne Frage dafür danken, dass Sie sich für eine unserer Kreativtechniken entschieden haben!</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Akzente im Eingangsbereich oder die individuelle Gestaltung von Kinderzimmern lassen sich heutzutage mit vielen Profitechniken und Effekten wunderschön umsetzen. Ob Sie Ihr Esszimmer endlich zu einem eleganten Salon aufwerten wollen, oder Ihr Treppenhaus hell und freundlich gestalten wollen: moderne Farben, Beschichtungen und Zierelemente lassen sich unendlich kombinieren und individualisieren.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Auf dieser Seite erfahren Sie mehr zu unseren Schmucktechniken!</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Unsere Kreativtechniken</h2>
            <div className="service-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <ServiceBox
                title="Effektbeschichtungen"
                body={`Effektbeschichtungen kombinieren Funktionalität mit Design: Mit unseren speziellen Putzen benötigen Sie keinen zusätzlichen Anstrich und keine Tapezierung mehr.

Mit Effektbeschichtungen lassen sich ansprechende Hochglanzeffekte, Mattoptik oder Marmorierungseffekte direkt auf der Putzschicht erzeugen und Wände werden zur optischen und funktionellen Highlights.`}
                image="/images/leistungen/kreativ-effektbeschichtungen.jpg"
                alt="Eine Wand mit Effektbeschichtung."
              />
              <ServiceBox
                title="Zierprofile"
                body={`Stuckelemente aus Styropor oder PU-Schaum sind eine preisgünstige Alternative zu aufwendigen Stuckarbeiten mit Spezialmörteln.

Veredeln Sie Ihre Räume mit vorgefertigten Stuckleisten, Zierleisten, Rosetten, Konsolen, Pilastern, Halbsäulen etc., die echtem Stuck täuschend ähnlich sehen, und in allen Farben gestrichen werden können.`}
                image="/images/leistungen/kreativ-zierprofile.jpeg"
                alt="Zierprofile und Stuckleisten an einer Decke."
              />
              <ServiceBox
                title="Wandbeläge"
                body={`Insbesondere repräsentative Wandflächen im Eingangs- oder Wohnbereich lassen sich effektvoll durch Spezialtapeten oder Reliefs aufwerten. Für eine besonders kreative Wandgestaltung bieten sich Wandbilder und Wand-Tattoos an.

Beispielsweise gestalten wir Kinderzimmer kreativ in den Farben von Superhelden, bringen Einzelmotive als Wandtattoo an oder gestalten Ihren Arbeitsplatz einzigartig mit einer Fototapete Ihrer Wahl. Wir beraten Sie gerne!`}
                image="/images/leistungen/kreativ-wandbelaege.jpeg"
                alt="Eine Wand mit einem Wandtattoo."
              />
              <ServiceBox
                title="Schmucktechniken"
                body={`Wischtechniken, Spachteltechniken und Schmucktechniken veredeln Innenräumen und sorgen für unvergessliche Einblicke. Geben Sie Ihren Räumen den finalen Touch, der Sie zu einem echten Blickfang verwandelt.

Mit Schmucktechniken können Sie beispielsweise Ihren Eingangsbereich und Hausflur repräsentativ gestalten. Im Esszimmer kann eine eindrucksvoll gestaltete Decke Ihre Zeit mit Freunden und Familie noch gemütlicher machen.`}
                image="/images/leistungen/kreativ-schmucktechniken.jpg"
                alt="Eine Wand, die mit einer Spachteltechnik gestaltet wurde."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
