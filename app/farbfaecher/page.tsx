import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";
import FarbFaecher from "@/app/components/farbfaecher/FarbFaecher";
import Button from "../components/buttons/Button";
import DividerBlock from "../components/layout/DividerBlock";

export const metadata: Metadata = {
  title: "Farbfächer | LOEWE Meister. Hand. Werk.",
  description:
    "Entdecken Sie den LOEWE Farbfächer: Wählen Sie Ihren Wunschton, passen Sie die Transparenz an und sehen Sie direkt, wie die Farbe an der Wand wirkt.",
};

export default function FarbfaecherPage() {
  return <>
    <main>
      <PageHero
        left="Finden Sie"
        title="Ihre Farbe"
        right="ganz einfach"
        image="/images/farbfaecher/hero.jpg"
      >
        <DividerBlock height={1} />
        <Button label="Zum Farbfächer" link="#farbfaecher" />
      </PageHero>
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Farbe, die <br />zu Ihnen passt</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Farben prägen die Atmosphäre eines Raumes wie kaum etwas anderes. Mit unserem Farbfächer bekommen Sie einen ersten Eindruck, wie ein Farbton an Ihrer Wand wirken kann – von zurückhaltenden Weiß- und Grautönen über warme Erdtöne bis zu satten Grün- und Blautönen.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Wählen Sie einfach eine Farbe aus dem Fächer und passen Sie die Transparenz an, um zu sehen, wie der Ton als deckender Anstrich oder als lasierende Oberfläche wirkt. Für die finale Entscheidung beraten wir Sie gerne persönlich – mit echten Farbmustern direkt bei Ihnen vor Ort.</p>
          </Reveal>
        </section>
        <section id="farbfaecher" aria-label="Der LOEWE Farbfächer">
          <FarbFaecher />
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
