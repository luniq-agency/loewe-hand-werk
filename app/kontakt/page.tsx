import type { Metadata } from "next";
import AnimatedRoutes from "../components/AnimatedRoutes";
import ContactForm from "../components/ContactForm";
import DividerBlock from "../components/layout/DividerBlock";
import LocationMap from "../components/map/LocationMap";

export const metadata: Metadata = {
    title: "Kontakt | LOEWE Meister. Hand. Werk.",
    description:
        "Nehmen Sie Kontakt mit LOEWE Meister. Hand. Werk. in Reutlingen auf und fordern Sie Ihr unverbindliches Angebot an.",
};

export default function KontaktPage() {
    return (<>

        <main>
            <section className="single-page">
                <AnimatedRoutes>
                    <div>
                        <h1 style={{ marginBottom: 32, marginLeft: "auto", marginRight: "auto", maxWidth: 800 }}>Nehmen Sie jetzt Kontakt auf.</h1>
                        <div className="contact-grid">
                            <div className="contact-cell" id="contact-cell-left">
                                <h3 style={{ textAlign: "left" }}>Hier finden Sie uns</h3>
                                <DividerBlock height={2} />
                                <p style={{ fontWeight: 600 }}>LOEWE Meister. Hand. Werk.</p>
                                <p>Kiefernweg 1<br />
                                    72770 Reutlingen</p>
                                <div style={{ height: 16 }}></div>
                                <p style={{ fontWeight: 600 }}>Öffnungszeiten</p>
                                <p>Montag bis Donnerstag 07:30 - 16:30<br />Freitag 07:30 - 13:30
                                </p>
                                <div style={{ height: 16 }}></div>
                                <div className="contact-row">
                                    <div className="icon-container">
                                        <i className="pi pi-envelope" />
                                    </div>
                                    <a href="mailto:info@loewe-handwerk.de">info@loewe-handwerk.de</a>
                                </div>
                                <div className="contact-row">
                                    <div className="icon-container">
                                        <i className="pi pi-phone" />
                                    </div>
                                    <a href="tel:004915112360689">+49 151 12360689</a>
                                </div>
                                <LocationMap />
                            </div>
                            <div className="contact-cell">
                                <h3 style={{ textAlign: "left" }}>Kontaktformular</h3>
                                <DividerBlock height={2} />
                                <span>Sie haben Fragen an unsere Spezialisten? Hinterlassen Sie uns eine Nachricht zu Ihrem Anliegen, wir melden uns unverbindlich bei Ihnen zurück und haben sicherlich die richtigen Antworten!</span>
                                <div style={{ height: 32 }}></div>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </AnimatedRoutes>
            </section>
        </main>
    </>
    )
}