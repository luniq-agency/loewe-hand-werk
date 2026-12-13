import type { Metadata } from "next";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Schimmelentfernung | LOEWE Meister. Hand. Werk.",
  description:
    "Professionelle Schimmelentfernung: Analyse, Entfernung und Prävention – damit Sie wieder beschwerdefrei in Ihren vier Wänden leben können.",
};

export default function SchimmelentfernungPage() {
  return <>
    <main>
      <PageHero
        left="Wir machen Schimmel den Garaus"
        title="Schimmelentfernung"
        right="von Loewe Hand. Werk."
        image="/images/leistungen/schimmelentfernung.jpeg"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Wir geben Schimmel <br />keine Chance</h2>
            <div className="line"></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ marginTop: 64, maxWidth: 640 }} className="mobile-left">Schimmel ist für jeden Hausbesitzer eine Belastung. Dabei sieht Schimmel nicht nur schlecht aus – er kann auch schwerwiegende Folgen haben.</p>
            <p className="mobile-left" style={{ maxWidth: 640 }}>Bestimmte Schimmelpilzarten sind gesundheitsgefährdend und müssen zügig nach vorgegebenen Richtlinien beseitigt werden. Sobald Sie einen Pilzbefall bemerkt haben oder Schimmel in Ihren Wohnräumen vermuten, sollten Sie sich also an einen Fachbetrieb wenden. Schimmel kann von einer Fachkraft frühzeitig erkannt und nachhaltig beseitigt werden – auch ohne den Einsatz von großen Gerätschaften!</p>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <h2 className="h2-left">So gehen wir gegen Schimmel vor</h2>
            <div className="service-grid">
              <ServiceBox
                title="Analyse"
                body={`Bevor wir mit der Schimmelentfernung beginnen, verschaffen wir uns einen Überblick: Welche Bereiche sind vom Schimmelbefall betroffen? Ist vielleicht ein Wasserschaden die Ursache?

Je besser wir die Gründe für den Befall kennen, umso leichter fällt uns der nächste Schritt, die Schimmelentfernung.`}
                image="/images/leistungen/schimmelentfernung-analyse.jpg"
                alt="Ein Schimmelbefall wird analysiert."
              />
              <ServiceBox
                title="Schimmelentfernung"
                body={`Nach der Bestandsaufnahme beginnen wir mit der Entfernung des Schimmels. Dabei unterstützt uns unsere jahrelange Expertise und professionelle Herangehensweise.

Mit chirurgischer Präzision entfernen wir den Schimmel, und stellen sicher, dass Sie wieder beschwerdefrei in Ihren vier Wänden leben können.`}
                image="/images/leistungen/schimmelentfernung-entfernung.jpg"
                alt="Schimmel wird von einer Wand entfernt."
              />
              <ServiceBox
                title="Prävention"
                body="Die Sanierung Ihrer Innenräume hat nach der Schimmelentfernung oberste Priorität. Dadurch beseitigen wir nicht nur die letzten Spuren des Schimmels; wir beugen auch aktiv der erneuten Bildung von Schimmel vor."
                image="/images/leistungen/schimmelentfernung-praevention.jpg"
                alt="Eine sanierte Wand nach der Schimmelentfernung."
              />
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
