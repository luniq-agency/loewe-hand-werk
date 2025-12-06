import AnimatedRoutes from "../components/AnimatedRoutes";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";

export default function KontaktPage() {
    return (
        <AnimatedRoutes>
            <Navbar />
            <main>
                <section className="single-page">
                    <div className="content-box">
                    <h1 style={{marginBottom:32}}>Nehmen Sie jetzt Kontakt auf.</h1>
                    <span>Sie haben Fragen an unsere Spezialisten? Hinterlassen Sie uns eine Nachricht zu Ihrem Anliegen, wir melden uns unverbindlich bei Ihnen zurück und haben sicherlich die richtigen Antworten!</span>
                    <div style={{height:32}}></div>
                    <ContactForm/>
                    </div>
                </section>
            </main>
            <Footer />
            </AnimatedRoutes>
    )
}