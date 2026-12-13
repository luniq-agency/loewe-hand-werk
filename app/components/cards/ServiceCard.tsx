import styles from "./Cards.module.css";

interface ServiceProps {
  title: string;
  image: string;
  href?: string;
  /** Kurzer Text unter dem Titel */
  subtitle?: string;
}

export default function ServiceCard(props: ServiceProps) {
const imagePath = `url(${props.image})`;
const slug = props.title.toLowerCase().replace(/\s+/g, "-");
const href = props.href ?? `/leistungen/${slug}`;

    return (
        <div className="service-banner" style={{backgroundImage:imagePath}}>
            <div className="service-overlay">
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
