import type { Metadata } from "next";
import Image from "next/image";
import AnimatedRoutes from "./components/AnimatedRoutes";
import ServiceCard from "./components/cards/ServiceCard";
import ReviewCard from "./components/cards/ReviewCard";
import { reviews } from "@/lib/reviews";
import Reveal from "./components/Reveal";
import RevealLetters from "./components/RevealLetters";
import RevealStatic from "./components/RevealStatic";
import ScrollZoom from "./components/ScrollZoom";
import Column from "./components/layout/Column";
import Button from "./components/buttons/Button";
import DividerBlock from "./components/layout/DividerBlock";

export const metadata: Metadata = {
  title: "LOEWE Meister. Hand. Werk. | Maler in Reutlingen & Umgebung",
  description:
    "LOEWE Meister. Hand. Werk. ist Ihr Maler- und Fachbetrieb in Reutlingen: Malerarbeiten, fugenlose Oberflächen, Böden, Fassaden und mehr – kreativ, nachhaltig, anregend.",
};

export default function Homepage() {
  return (
    <AnimatedRoutes>
      <main>
        <section className="hero-home">
          <Column alignItems="center" gap={80}>
            <div className="hero-content" style={{ color: "black" }}>
              <RevealLetters
                text="LOEWE Meister. Hand. Werk."
                charDelay={0.04}
                duration={0.45}
                initialY={8}
                revealOnView={true}
                once={true}
                delay={0.75}
              />
              <h1 className="h1-heading" style={{ color: "black" }}>
                <RevealLetters
                  text="Konzepte,"
                  charDelay={0.04}
                  duration={0.45}
                  initialY={8}
                  className="h1"
                  revealOnView={true}
                  once={true}
                  delay={0}

                />
                <RevealLetters
                  text="die begeistern"
                  charDelay={0.04}
                  duration={0.45}
                  initialY={8}
                  className="h1"
                  revealOnView={true}
                  once={true}
                  delay={0.4}
                />
              </h1>
              <RevealLetters
                text="Reutlingen & Umgebung"
                charDelay={0.04}
                duration={0.45}
                initialY={8}
                revealOnView={true}
                once={true}
                delay={1.1}
              />

            </div>
            <Button label="Jetzt anfragen" link="/kontakt" />
          </Column>
        </section>
        <section className="image-gallery">
          <ScrollZoom denom="gallery-1">
            <Image src="/images/glassfassade.avif" alt="Ein Foto zeigt eine wunderschöne Glassfassade mit Ausblick auf einen Garten." width={4608} height={3456} sizes="100vw" className="gallery-image" />
          </ScrollZoom>
          <ScrollZoom denom="gallery-2">
            <Image src="/images/badezimmer-fugenlos.avif" alt="Ein Foto zeigt ein fugenloses Badezimmer." width={2000} height={1500} sizes="100vw" className="gallery-image" />
          </ScrollZoom>
          <ScrollZoom denom="gallery-3">
            <Image src="/images/kueche.avif" alt="Ein Foto zeigt eine Küche." width={4000} height={3000} sizes="100vw" className="gallery-image" />
          </ScrollZoom>
          <ScrollZoom denom="gallery-4">
            <Image src="/images/boden.avif" alt="Ein Foto zeigt einen Boden, der von LOEWE Meister. Hand. Werk. verlegt wurde." width={4000} height={3000} sizes="100vw" className="gallery-image" />
          </ScrollZoom>

        </section>
        <section style={{ paddingTop: 128 }}>
          <Reveal denom="hero-content">
            <div className="line" style={{ width: "100%" }}></div>
            <div className="section-header-column">
              <RevealLetters
                text="Kreativ."
                charDelay={0.04}
                duration={0.7}
                initialY={8}
                className="h2"
                revealOnView={true}
                once={true}
                delay={0.3}
              />
              <RevealLetters
                text="Nachhaltig."
                charDelay={0.04}
                duration={0.7}
                initialY={8}
                className="h2"
                revealOnView={true}
                once={true}
                delay={0.6}
              />
              <RevealLetters
                text="Anregend."
                charDelay={0.04}
                duration={0.7}
                initialY={8}
                className="h2"
                revealOnView={true}
                once={true}
                delay={0.9}
              />
            </div>
            <div className="line" style={{ width: "100%" }}>

            </div>
          </Reveal>
          <Reveal>
            <p style={{ textAlign: "center", maxWidth: 640, marginTop: 32 }}>Die Maler- und Stuckateurprofis von Loewe kümmern sich um alle Oberflächen im Innen- und Außenbereich wie Wände, Decken, Böden und Fassaden. Kreativ. Nachhaltig. Anregend – das Motto des Unternehmens versucht das siebenköpfige Team Tag für Tag in die Tat umzusetzen.</p>
            <p style={{ textAlign: "center", maxWidth: 640, marginTop: 32 }}>Mit Kreativität werden einzigartige Konzepte erstellt, nachhaltig sind die eingesetzten Materialien und anregend sollen die Ideen und die Gespräche mit dem Kunden sein. Dadurch entstehen Räumlichkeiten, Farbspiele und Oberflächen, die den Kunden begeistern und dem Team großen Spaß bei der Umsetzung bereiten.</p>
            <p style={{ textAlign: "center", maxWidth: 640, marginBottom: 64, marginTop: 32 }}>Für die sieben Mitarbeiter ist der sachkundige Umgang mit den Werkstoffen und deren präzise Verarbeitung selbstverständlich. Inhaber Tim Loewe versichert: »Die von uns verarbeiteten Materialien stammen fast ausschließlich von regionalen Herstellern und sind sowohl qualitativ hochwertig als auch umweltfreundlich.</p>
          </Reveal>
          <Button label="Jetzt Kontakt aufnehmen" link="/kontakt" />
          <DividerBlock height={5} />
          <RevealStatic denom="full-width">
            <Image src="/images/tim-loewe-meister-hand-werk.avif" alt="Ein Foto zeigt Tim LOEWE, den Inhaber des Maler- und Fachbetriebs von LOEWE Meister. Hand. Werk." width={2000} height={1500} sizes="100vw" className="about-image" />
          </RevealStatic>
        </section>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line" style={{ width: "100%" }}></div>
            <h2>Kundenstimmen</h2>
            <div className="line" style={{ width: "100%" }}></div>
          </Reveal>
          <Reveal denom="content-centered">
            <p style={{ textAlign: "center", maxWidth: 640, marginTop: 32 }}>Was unsere Kundinnen und Kunden über die Zusammenarbeit mit LOEWE Meister. Hand. Werk. sagen.</p>
          </Reveal>
          <Reveal denom="review-grid">
            {reviews.slice(0, 3).map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </Reveal>
          <Button label="Alle Referenzen ansehen" link="/referenzen" />
        </section>
        <section className="left-to-right">
          <div className="slick-wrapper">
            <Reveal denom="slick-left">
              <RevealLetters
                text="Unsere Leistungen"
                charDelay={0.04}
                duration={0.45}
                initialY={8}
                className="h2"
                revealOnView={true}
                once={true}
                delay={0}
              />
              <p style={{ maxWidth: 480 }}>LOEWE Meister. Hand. Werk. steht seit drei Generationen für  meisterhafte Leistungen im Innen- und Außenbereich.<br></br><br></br>
                Was auch immer Sie rund um Ihr Zuhause benötigen, wir sind Ihr Ansprechpartner.</p>
              <Button label="Alle Leistungen ansehen" link="/leistungen" />
            </Reveal>
            <div className="slick-track">
              <ServiceCard title="Malerarbeiten" subtitle="Anstriche, Tapeten, Putz und Akustikbeläge – wir bringen Farbe ins Leben." href="/leistungen/malerarbeiten" image="/images/leistungen/karte-malerarbeiten.webp" />
              <ServiceCard title="Fugenlos" subtitle="Nahtlose Oberflächen für Badezimmer mit zeitlosem Design und einfacher Pflege." href="/leistungen/fugenlos" image="/images/leistungen/karte-fugenlos.webp" />
              <ServiceCard title="Böden" subtitle="Verlegearbeiten und Bodenbeschichtungen – das Fundament für Ihr Zuhause." href="/leistungen/boeden" image="/images/leistungen/karte-boeden.webp" />
              <ServiceCard title="Schimmelentfernung" subtitle="Analyse, Entfernung und Prävention – damit Sie sorgenfrei wohnen." href="/leistungen/schimmelentfernung" image="/images/leistungen/karte-schimmelentfernung.jpeg" />
            </div>
          </div>
        </section>
        <section className="section-default" id="section-partner">
          <Reveal denom="hero-content max-800">

            <div className="line" style={{ width: "100%" }}></div>
            <h2>Unsere Partner</h2>
            <div className="line" style={{ width: "100%" }}></div>

          </Reveal>
          <Reveal>
            <div className="partner-grid">
              <div id="partner-1" className="partner-white">
                <Image src="/partner/brillux.png" alt="Das Logo von Brillux." width={500} height={500} sizes="(max-width: 768px) 45vw, 200px" />
              </div>
              <div id="partner-2" className="partner-black">
                <Image src="/partner/murface.png" alt="Das Logo von Murface." width={500} height={500} sizes="(max-width: 768px) 45vw, 200px" />
              </div>
              <div id="partner-3" className="partner-white">
                <Image src="/partner/brillux.png" alt="Das Logo von Brillux." width={500} height={500} sizes="(max-width: 768px) 45vw, 200px" />
              </div>
              <div id="partner-4" className="partner-black">
                <Image src="/partner/baqua.png" alt="Das Logo von Baqua." width={500} height={500} sizes="(max-width: 768px) 45vw, 200px" />
              </div>
              <div id="partner-5" className="partner-white">
                <Image src="/partner/dracholin.png" alt="Das Logo von Dracholin." width={500} height={500} sizes="(max-width: 768px) 45vw, 200px" />
              </div>
              <div id="partner-6" className="partner-black">
                <Image src="/partner/baqua.png" alt="Das Logo von Baqua." width={500} height={500} sizes="(max-width: 768px) 45vw, 200px" />
              </div>

            </div>
          </Reveal>
        </section>
      </main>
    </AnimatedRoutes>
  );
}
