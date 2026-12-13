import type { Metadata } from "next";
import AnimatedRoutes from "../../components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import Reveal from "@/app/components/Reveal";
import RevealStatic from "@/app/components/RevealStatic";

export const metadata: Metadata = {
  title: "Profil | LOEWE Meister. Hand. Werk.",
  description:
    "Seit Generationen steht LOEWE für meisterhafte Arbeit im Innen- und Außenbereich – ein familiengeführter Maler- und Fachbetrieb im Großraum Reutlingen.",
};

export default async function ProfilePage() {

  return <>
    <main>
      
      <PageHero 
      title="LOEWE"
      left="Wir stellen"
      right="uns vor"
      image="/images/loewe-meister-hand-werk.jpg"
      />
      <AnimatedRoutes>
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
    </AnimatedRoutes>
  </main>
</>
  ;
}