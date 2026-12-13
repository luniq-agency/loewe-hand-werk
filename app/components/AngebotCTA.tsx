import Reveal from "./Reveal";
import Button from "./buttons/Button";

/** "Angebot anfordern"-Abschnitt am Ende der Leistungsseiten */
export default function AngebotCTA() {
  return (
    <section className="section-default">
      <Reveal denom="hero-content max-800">
        <div className="line" style={{ width: "100%" }}></div>
        <h2>Angebot anfordern</h2>
        <div className="line" style={{ width: "100%" }}></div>
      </Reveal>
      <Reveal denom="content-centered">
        <p style={{ textAlign: "center", maxWidth: 640, marginTop: 32, marginBottom: 32 }}>
          Haben wir Ihr Interesse entdeckt? Fordern Sie jetzt Ihr unverbindliches Angebot an.
        </p>
        <Button label="Jetzt Angebot anfordern" link="/kontakt" />
      </Reveal>
    </section>
  );
}
