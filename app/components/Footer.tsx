
import Image from "next/image"
import Link from "next/link"

export default function Footer() {
    return (
        <footer className="footer-wrapper">
            <div className="footer-content">
            <div className="footer-box-center">
                <div className="line"></div>
<Link href="/"> <Image className="logo-footer inverted" src="/logo-weiss.webp" width={250} height={60} alt="Logo" /></Link>
<div className="line"></div>
</div>
                <div className="social-icons mobile-centered" id="social-footer">
              <a target="_blank" aria-label="Link zur Instagram-Seite von LOEWE Meister. Hand. Werk." href="https://www.instagram.com/loewe_meister.hand.werk/"><i style={{ fontSize: '2rem' }} className="pi pi-instagram"></i></a>
              <a target="_blank" aria-label="Link zum WhatsApp-Kontakt mit LOEWE Meister. Hand. Werk." href="https://wa.me/491632155127"><i style={{ fontSize: '2rem' }}className="pi pi-whatsapp"></i></a>
              <a target="_blank" aria-label="Link zur Xing-Seite von LOEWE Meister. Hand. Werk." href="https://www.xing.com/profile/Tim_Loewe6"><img src="/xing-logo.svg" style={{ width: '2rem' }}/></a>
            </div>
                <div className="footer-row">
                    <div className="footer-powered">
                    <span className="footer-text">Design & Entwicklung durch <a href="https://lukasrauhaus.com" target="_blank">Lukas Rauhaus</a></span>
                    </div>
                    <div className="footer-cell align-right" id="legal-links">
                    <a href="/datenschutz">Datenschutz</a>
                    <a href="/impressum">Impressum</a>
                </div>
                </div>
                
            </div>
        </footer>
    )
}