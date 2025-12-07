import ReservationForm from "../../components/ReservationForm";
import AnimatedRoutes from "../../components/AnimatedRoutes";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import GuestListForm from "../../components/ContactForm";
import PageHero from "@/app/components/PageHero";
import ServiceBox from "@/app/components/ServiceBox";
import Reveal from "@/app/components/Reveal";

export default async function FugenlosPage() {

  return <AnimatedRoutes>
    <Navbar />
    <main>
      <PageHero 
      title="Fugenlos"
      left="Nahtlos"
      right="Modern"
      image="/fugenlos.jpeg"
      />
      <section className="section-default">
        <Reveal denom="content-centered">
        <h2 className="h2-left">Nahtlose Schönheit für Ihr Badezimmer</h2>
        <p className="mobile-left" style={{maxWidth:640}}>Fugenlos – dieses Prädikat verspricht eine einzigartige Kombination aus Eleganz, Funktionalität und Komfort. Der nahtlose Ansatz verwandelt Badezimmer in einen Hingucker, der ein zeitloses Design spielend leicht mit Robustheit verbindet.</p>

<p className="mobile-left" style={{maxWidth:640}}>Dank der unendlichen Gestaltungsmöglichkeiten in Form, Farbe und Struktur kommt auch die Individualität nicht zu kurz. Auf Wunsch verleihen wir Ihrem Badezimmer den persönlichen Touch, den es so kein zweites Mal gibt.</p>

<p className="mobile-left" style={{maxWidth:640}}>Dabei bieten fugenlose Oberflächen nicht nur optische Vorteile. Sie beugen Schimmel vor und sind dank ihrer einfachen Reinigung eine hygienische Lösung, die Ihr Badezimmer in ein echtes Unikat verwandeln werden.</p>

<p className="mobile-left" style={{maxWidth:640}}>Dank unserer jahrelangen Erfahrung in der Planung, Konstruktion und der Pflege fugenloser Badezimmer wissen wir ganz genau, worauf es ankommt.</p>

<p className="mobile-left" style={{maxWidth:640}}>Das Ergebnis: moderne Räume, die Ihrem Zuhause einen Hauch von Luxus verleihen.</p>
</Reveal>
      </section>
      <section>
        <div className="content section-content">
          <h2 className="h2-left">Unsere Leistungen für fugenlose Oberflächen</h2>
          <div className="service-grid">
        <ServiceBox
        title="Design und Planung"
        body="Der Schritt zum fugenlosen Raum beginnt bei der Planung. Gemeinsam mit Ihnen entwerfen wir ein Design, dass Ihren Vorstellungen entspricht."
        alt="Ein Foto zeigt die Planung eines fugenlosen Badezimmers"
        image="/fugenlos.jpeg"/>
        <ServiceBox
        title="Aufbringung"
        body="Dank unserer jahrelangen Erfahrung bringen wir fugenlose Oberflächen in Rekordzeit auf. Unsere Arbeit lässt keine Fragen offen, damit Sie Ihre neuen Innenräume problemlos genießen können."
        image="/fugenlos.jpeg"
        alt="Ein Mann bringt eine fugenlose Oberfläche auf." />
        <ServiceBox
        title="Reinigung und Pflege"
        body="Reinigung und eine Erneuerung der Oberflächen gehören ebenfalls zu unserem Angebot. Falls gewünscht, können Ihre Räume auch in anderen Farbtönen überarbeitet werden."
        alt="Ein Foto zeigt die Planung eines fugenlosen Badezimmers"
        image="/fugenlos.jpeg"/>
        </div>
        </div>
        
      </section>
  <Footer />
  </main>
  </AnimatedRoutes>
  ;
}