
import Image from "next/image"
import Link from "next/link"
import { IconButton } from "./buttons/IconButton"
import Row from "./layout/Row"
import Column from "./layout/Column"

export default function Footer() {
    return (
        <footer className="footer-wrapper">
            <div className="footer-content">
                <Column alignItems="center">
                    <div className="footer-box-center">
                        <div className="line"></div>
                        <Link href="/"> <Image className="logo-footer inverted" src="/logo-weiss.webp" width={250} height={60} alt="Logo" /></Link>
                        <div className="line"></div>
                    </div>
                    <Row gap={8} justifyContent="center">
                        <IconButton bg="var(--smoke-green)" icon="/icons/instagram.png" label="LOEWE Hand. Werk. auf Instagram" link="https://www.instagram.com/loewe_meister.hand.werk/" padding={8} size={24} />
                        <IconButton bg="var(--smoke-green)" icon="/icons/whatsapp.png" label="LOEWE Hand. Werk. per WhatsApp kontaktieren" link="https://wa.me/491632155127" padding={8} size={24} />
                        <IconButton bg="var(--smoke-green)" icon="/icons/xing.png" label="Tim Loewe auf XING" link="https://www.xing.com/profile/Tim_Loewe6" padding={8} size={24} />
                    </Row>
                    <div className="footer-row">
                        <div className="footer-powered">
                            <span className="footer-text">Design & Entwicklung durch <a href="https://lukasrauhaus.com" target="_blank">Lukas Rauhaus</a></span>
                        </div>
                        <div className="footer-cell align-right" id="legal-links">
                            <a href="/datenschutz">Datenschutz</a>
                            <a href="/impressum">Impressum</a>
                        </div>
                    </div>
                </Column>




            </div>
        </footer>
    )
}