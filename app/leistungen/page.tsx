import type { Metadata } from "next";
import Link from "next/link";
import AnimatedRoutes from "@/app/components/AnimatedRoutes";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/cards/ServiceBox";
import Reveal from "@/app/components/Reveal";
import AngebotCTA from "@/app/components/AngebotCTA";

export const metadata: Metadata = {
  title: "Leistungen | LOEWE Meister. Hand. Werk.",
  description:
    "Fugenlos, Malerarbeiten, Kreativtechnik, Fassaden, Trockenbau, Böden, Schimmelentfernung, Wasserschäden und Wärmedämmung – LOEWE Hand. Werk. ist Ihr Partner für anspruchsvolle Projekte.",
};

const leistungen = [
  {
    title: "Fugenlos",
    href: "/leistungen/fugenlos",
    image: "/images/leistungen/fugenlos.jpeg",
    body: "Nahtlos, makellos – das ist bei fugenlosen Oberflächen vorprogrammiert. Durch die Spezialtechniken verschwimmen die Grenzen zwischen Oberflächen, und es entsteht ein unvergleichlicher Look. Wir wissen genau, wie wir Ihre Innenräume in ein Unikat verwandeln.",
  },
  {
    title: "Malerarbeiten",
    href: "/leistungen/malerarbeiten",
    image: "/images/leistungen/malerarbeiten.jpeg",
    body: "Wir bringen Farbe ins Leben. Unsere Malerarbeiten verleihen Innenräumen den gewünschten Look und verwandeln Außenbereiche in einen Blickfang. Putz, Tapeten, Akustikbeläge – unsere Leistungen für Ihre Räume kennen keine Grenzen.",
  },
  {
    title: "Kreativtechnik",
    href: "/leistungen/kreativtechnik",
    image: "/images/leistungen/kreativtechnik.webp",
    body: "Mit unseren Kreativtechniken verleihen Sie Ihren Innenräumen das gewisse Etwas. Beschichtungen, Wandtattoos und -beläge setzen Akzente und schaffen einzigartige Kunstwerke. Egal, ob Büro, Kinder- oder Wohnzimmer: Dank unserer professionellen Leistungen wird jedes Zimmer zum Schmuckstück.",
  },
  {
    title: "Fassaden",
    href: "/leistungen/fassadenarbeiten",
    image: "/images/leistungen/fassadenarbeiten.webp",
    body: "Wahre Schönheit kommt zwar von Innen – ein ansprechendes Äußeres trägt aber ebenso zu einem attraktiven Look bei. Fassaden sind für uns daher mehr als nur Wände. Unsere Leistungen für Putz, Anstriche und Pflege von Fassaden verpassen Ihrem Gebäude den finalen Touch.",
  },
  {
    title: "Trockenbau",
    href: "/leistungen/trockenbau",
    image: "/images/leistungen/trockenbau.webp",
    body: "Mit Trockenbau günstig und schnell mehr Raum schaffen: Zwischenwände, Deckenkonstruktionen und Böden in Trockenbauweise sind bedeutend kostengünstiger, zeitsparender und sauberer als die massive Bauweise.",
  },
  {
    title: "Böden",
    href: "/leistungen/boeden",
    image: "/images/leistungen/boeden.webp",
    body: "Kein Raum kann auf einen funktionellen Boden verzichten. Ob Teppich, PVC oder Laminat: Stil und Struktur eines jeden Raumes werden durch den Boden bestimmt. Hochwertige Bodenverlegearbeiten und Bodenbeschichtungen gehören zu unserem Portfolio. Unsere Böden legen das Fundament für Ihr perfektes Zuhause.",
  },
  {
    title: "Schimmelentfernung",
    href: "/leistungen/schimmelentfernung",
    image: "/images/leistungen/schimmelentfernung.jpeg",
    body: "Schimmel ist nicht nur ein optischer Makel, bestimmte Schimmelpilzarten können sogar gesundheitsgefährdend sein. Dann ist schnelles Handeln mithilfe von Experten gefragt. Wir entfernen Schimmel, sanieren Wände und renovieren nach Schimmelbefall – damit Sie Ihr Zuhause sorgenfrei genießen können.",
  },
  {
    title: "Wasserschäden",
    href: "/leistungen/wasserschaeden",
    image: "/images/leistungen/wasserschaeden.jpeg",
    body: "Ein Wasserschaden ist mehr als nur ärgerlich. Ob selbst verschuldet, oder durch einen Konstruktionsfehler ausgelöst: Jetzt heißt es schnell handeln. Die Experten von Loewe Hand. Werk. kümmern sich um Ihren Wasserschaden, von der Soforthilfe bis zur Renovierung.",
  },
  {
    title: "Wärmedämmung",
    href: "/leistungen/waermedaemmung",
    image: "/images/leistungen/waermedaemmung.webp",
    body: "Effektive Dämmung bedeutet effektives Heizen und ein angenehmes Klima in Ihren vier Wänden. Unsere Leistungen für Wärmedämmung sorgen dafür, dass Sie sich zu Hause wohlfühlen. Von Fassadendämmung bis zur Dachdämmung, wir unterstützen Sie gerne mit unseren Leistungen.",
  },
];

export default function LeistungenPage() {
  return <>
    <main>
      <PageHero
        left="Unsere Expertise"
        title="Leistungen"
        right="für Ihre Bedürfnisse"
        image="/images/leistungen/malerarbeiten.jpeg"
      />
      <AnimatedRoutes>
        <section className="section-default">
          <Reveal denom="hero-content max-800">
            <div className="line"></div>
            <h2 className="h2-left">Ihr Partner für <br />anspruchsvolle Projekte</h2>
            <div className="line"></div>
          </Reveal>
        </section>
        <section>
          <div className="content section-content">
            <div className="service-grid">
              {leistungen.map((l) => (
                <Link key={l.href} href={l.href}>
                  <ServiceBox title={l.title} body={l.body} image={l.image} alt={l.title} />
                </Link>
              ))}
            </div>
          </div>
        </section>
        <AngebotCTA />
      </AnimatedRoutes>
    </main>
  </>;
}
