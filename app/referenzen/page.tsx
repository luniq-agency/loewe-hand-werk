import type { Metadata } from "next";
import AnimatedRoutes from "../components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import RevealStatic from "@/app/components/RevealStatic";

export const metadata: Metadata = {
  title: "Referenzen | LOEWE Meister. Hand. Werk.",
  description:
    "Referenzen von LOEWE Meister. Hand. Werk.: Projekte im Innen- und Außenbereich aus Reutlingen und Umgebung.",
};

export default async function ProfilePage() {

  return <AnimatedRoutes>
    <main>
      <PageHero 
      title="Referenzen"
      left="Projekte"
      right="Eindrücke"
      image="/images/header-referenzen.jpg"
      />
      <section className="section-default">
        <Reveal denom="content-centered">
        <h2 className="h2-left">Über LOEWE</h2>
        <p className="mobile-left" style={{maxWidth:640}}>Der Name LOEWE steht seit Generationen für meisterhafte Arbeit im Innen- und Außenbereich. Das familiengeführte Unternehmen kombiniert dabei Kreativität, Zuverlässigkeit und wahrlich meisterliches Handwerk.</p>

<p className="mobile-left" style={{maxWidth:640}}>Bereits seit den 70er Jahren bringt LOEWE Visionen zum Leben. Neben klassischen Arbeiten hat sich das Portfolio des Unternehmens über die Jahre stetig erweitert. Heute gehört LOEWE Meister. Hand. Werk. zu den renommiertesten Maler- und Fachbetrieben im Großraum Reutlingen.</p>

<p className="mobile-left" style={{maxWidth:640}}>Gemäß dem Motto <strong>Kreativ. Nachhaltig. Anregend.</strong> setzen wir Konzepte in die Realität um.</p>

</Reveal>
<div style={{height:128}}></div>
<RevealStatic denom="full-width">
<img className="about-image" src="/images/about-banner.jpg"/>
</RevealStatic>
      </section>
      <section>
        <div className="content section-content">
          <h2 className="h2-left">Unsere Leistungen für fugenlose Oberflächen</h2>
          
        </div>
        
      </section>
  </main>
  </AnimatedRoutes>
  ;
}