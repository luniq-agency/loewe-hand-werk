import Image from "next/image";
import styles from "./Cards.module.css";

interface ServiceProps {
  title: string;
  image: string;
  href?: string;
  /** Kurzer Text unter dem Titel */
  subtitle?: string;
}

export default function ServiceCard(props: ServiceProps) {
const slug = props.title.toLowerCase().replace(/\s+/g, "-");
const href = props.href ?? `/leistungen/${slug}`;

    return (
        <div className="service-banner" style={{ position: "relative" }}>
            {/* next/image statt CSS-Hintergrund: passende Größe, modernes Format und Lazy Loading */}
            <Image
                src={props.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover", zIndex: 0 }}
            />
            <div className="service-overlay" style={{ position: "relative", zIndex: 1 }}>
                <div className={styles.serviceCardText}>
                    <a href={href} className="service-title">{props.title}</a>
                    {props.subtitle && <p className={styles.serviceCardSubtitle}>{props.subtitle}</p>}
                </div>
                <div className="arrow-box">

                </div>
            </div>
        </div>
    )
}
