import AnimatedRoutes from "./components/AnimatedRoutes";
import Link from "next/link";
import Navbar from "./components/Navbar";
import EventsCard from "./components/EventCard";
import Footer from "./components/Footer";
import { getJobs } from "@/lib/jetadmin";
import Marquee from "./components/TextMarquee";
import { Button } from "primereact/button";
import ServiceCard from "./components/ServiceCard";
import Reveal from "./components/Reveal";
import RevealLetters from "./components/RevealLetters";
import ButtonBorder from "./components/ButtonBorder";
import RevealStatic from "./components/RevealStatic";

export default function Homepage() {
  return (
    <AnimatedRoutes>
      <Navbar />
      <main>
        <section className="hero-home">
          {/*<div className="overlay"></div> */}
          
          <div className="hero-content" style={{color:"black"}}>
            <RevealLetters
          text="LOEWE Meister. Hand. Werk."
          charDelay={0.04}
          duration={0.45}
          initialY={8}
          revealOnView={true}
          once={true}
          delay={0.75}
        />
          <h1 className="h1-heading" style={{color:"black"}}>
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
          </section>
          <section className="image-gallery">
            <RevealStatic>
            <img src="/images/glassfassade.jpg" className="gallery-image" id="gallery-1" />
             </RevealStatic>
             <RevealStatic>
            <img src="/images/badezimmer-fugenlos.jpg" className="gallery-image" id="gallery-2" />
             </RevealStatic>
             <RevealStatic>
            <img src="/images/kueche.jpg" className="gallery-image" id="gallery-3" />
             </RevealStatic>
             <RevealStatic>
            <img src="/images/boden.jpg" className="gallery-image" id="gallery-4" />
             </RevealStatic>
           
          </section>
          <section style={{paddingTop:128}}>
            
            <Reveal denom="hero-content">
              <div className="line" style={{width:"100%"}}></div>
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
              <div className="line" style={{width:"100%"}}>

              </div>
            </Reveal>
            <Reveal>
            <p style={{textAlign:"center",maxWidth:640,marginTop:32}}>Die Maler- und Stuckateurprofis von Loewe kümmern sich um alle Oberflächen im Innen- und Außenbereich wie Wände, Decken, Böden und Fassaden. Kreativ. Nachhaltig. Anregend – das Motto des Unternehmens versucht das siebenköpfige Team Tag für Tag in die Tat umzusetzen.</p>

<p style={{textAlign:"center",maxWidth:640,marginTop:32}}>Mit Kreativität werden einzigartige Konzepte erstellt, nachhaltig sind die eingesetzten Materialien und anregend sollen die Ideen und die Gespräche mit dem Kunden sein. Dadurch entstehen Räumlichkeiten, Farbspiele und Oberflächen, die den Kunden begeistern und dem Team großen Spaß bei der Umsetzung bereiten.</p>

<p style={{textAlign:"center",maxWidth:640,marginBottom:64,marginTop:32}}>Für die sieben Mitarbeiter ist der sachkundige Umgang mit den Werkstoffen und deren präzise Verarbeitung selbstverständlich. Inhaber Tim Loewe versichert: »Die von uns verarbeiteten Materialien stammen fast ausschließlich von regionalen Herstellern und sind sowohl qualitativ hochwertig als auch umweltfreundlich.</p></Reveal>
            <RevealStatic denom="full-width">
            <img className="about-image" src="/images/tim-loewe-meister-hand-werk.jpg"/>
            </RevealStatic>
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
<p style={{maxWidth:480}}>LOEWE Meister. Hand. Werk. steht seit drei Generationen für  meisterhafte Leistungen im Innen- und Außenbereich.<br></br><br></br>
Was auch immer Sie rund um Ihr Zuhause benötigen, wir sind Ihr Ansprechpartner.</p>
<ButtonBorder label="Kontakt aufnehmen" />
</Reveal>
              <div className="slick-track">
<ServiceCard title="Malerarbeiten" image="/leistungen-malerarbeiten.jpg"/>
<ServiceCard title="Fugenlos"image="/leistungen-fugenlos.jpg"/>
<ServiceCard title="Böden" image="/leistungen-fugenlos.jpg"/>
<ServiceCard title="Schimmelentfernung" image="/leistungen-fugenlos.jpg"/>
              </div>
            </div>
          </section>
          <section className="section-default">
            <Reveal denom="hero-content max-800">
               
              <div className="line" style={{width:"100%"}}></div>
              <h2>Unsere Partner</h2>
              <div className="line" style={{width:"100%"}}></div>
              
            </Reveal>
            <Reveal>
            <div className="partner-grid">
              <div id="partner-1" className="partner-white">
<img src="/partner/brillux.png" alt="Das Logo von Brillux."/>
              </div>
              <div id="partner-2" className="partner-black">
                <img src="/partner/murface.png" alt="Das Logo von Murface."/>
              </div>
              <div id="partner-3" className="partner-white">
<img src="/partner/brillux.png" alt="Das Logo von Brillux."/>
              </div>
              <div id="partner-4" className="partner-black">
                <img src="/partner/baqua.png" alt="Das Logo von Baqua."/>
              </div>
              <div id="partner-5" className="partner-white">
                <img src="/partner/dracholin.png" alt="Das Logo von Dracholin."/>
              </div>
              <div id="partner-6" className="partner-black">
                <img src="/partner/baqua.png" alt="Das Logo von Baqua."/>
              </div>
              
            </div>
            </Reveal>
          </section>
            <Footer />
      </main>
    </AnimatedRoutes>
  );
}
