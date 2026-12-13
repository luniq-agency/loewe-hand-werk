import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Wasserschäden | LOEWE Meister. Hand. Werk.",
  description:
    "Wasserschaden? Schwamm drüber! Soforthilfe und Renovierung nach Wasserschäden – von der Trocknung bis zum letzten Pinselstrich.",
};

export default function WasserschaedenPage() {
  return <>
    <main>
      <PageHero
        left="Wasserschaden?"
        title="Schwamm drüber!"
        right="Unsere Leistungen rund um Wasserschäden"
        image="/images/leistungen/wasserschaeden.jpeg"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Wir bringen Sie <br />ins Trockene</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Wasserschäden sind in Deutschland an der Tagesordnung. Ob selbst verschuldet oder durch Installationsfehler: jetzt heißt es handeln und den Fachmann rufen.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Je nachdem, wie früh ein Wasserschaden erkannt wird, müssen Wände trockengelegt und der Innenputz erneuert werden. Bei kleineren Schäden, die sofort erkannt werden, reicht oft eine Trocknungsphase und ein neuer Anstrich.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Im Zweifelsfall gilt aber: Fragen Sie den Experten. Wir bei Loewe Hand. Werk. wissen ganz genau, wie Wasserschäden behandelt werden müssen.</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">Wasserschaden: Wir helfen!</h2>
            <div className="service-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <ServiceBox
                title="Soforthilfe"
                body="Ist der Wasserschaden einmal da, zählt jede Sekunde. Durch schnelles Handeln können Sie den Schaden eingrenzen. Wir analysieren das Ausmaß des Wasserschadens, legen die Wände trocken und entfernen das überschüssige Wasser."
                image="/images/leistungen/wasserschaden-soforthilfe.jpg"
                alt="Soforthilfe bei einem Wasserschaden."
              />
              <ServiceBox
                title="Renovierung"
                body="Nachdem der Schaden beseitigt wurde, kümmern wir uns auf Wunsch um die Renovierungsarbeiten. Von der Erneuerung des Innenputzes bis zum letzten Pinselstrich: Wir sorgen dafür, dass Sie sich wieder wohl in Ihrem Zuhause fühlen."
                image="/images/leistungen/wasserschaden-renovierung.jpg"
                alt="Renovierungsarbeiten nach einem Wasserschaden."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
