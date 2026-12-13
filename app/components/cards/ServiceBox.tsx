import styles from "./Cards.module.css";

interface ServiceProps {
    image?: string;
    title: string;
    /** Absätze mit einer Leerzeile trennen */
    body: string;
    alt?: string;
}

export default function ServiceBox(props: ServiceProps) {
    const paragraphs = props.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

    return (
        <div className={styles.serviceBox}>
            {props.image && <img src={props.image} width="100%" className="service-box-image" alt={props.alt ?? ""} />}
            <div className={styles.serviceBoxContent}>
                <h3 className={styles.serviceBoxHeader}>{props.title}</h3>
                {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div></div>
    )
}
