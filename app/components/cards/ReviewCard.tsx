import styles from "./Cards.module.css";
import type { Review } from "@/lib/reviews";

const formatDate = (date: string) => {
  const d = new Date(date);
  return isNaN(d.getTime()) ? date : d.toLocaleDateString("de-DE", { month: "long", year: "numeric" });
};

export default function ReviewCard({ name, text, rating, source, date }: Review) {
  const stars = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <figure className={styles.reviewCard}>
      <div className={styles.reviewHeader}>
        <span className={styles.reviewStars} role="img" aria-label={`${stars} von 5 Sternen`}>
          {"★".repeat(stars)}
          <span className={styles.reviewStarsEmpty}>{"★".repeat(5 - stars)}</span>
        </span>
        <span className={styles.reviewQuote} aria-hidden="true">“</span>
      </div>
      <blockquote className={styles.reviewText}>{text}</blockquote>
      <figcaption className={styles.reviewAuthor}>
        <strong>{name}</strong>
        {(source || date) && (
          <span className={styles.reviewMeta}>
            {[source, date && formatDate(date)].filter(Boolean).join(" · ")}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
