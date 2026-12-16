import Link from 'next/link';
import styles from './Buttons.module.css';

interface Props {
  bg?: string;
  color?: string;
  disabled?: boolean;
  icon: string;
  /** Beschreibung für Screenreader, z.B. "Instagram" */
  label?: string;
  link?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  padding?: string | number;
  round?: boolean;
  /** Größe des Icons in px – der Button wächst inkl. padding mit */
  size?: number;
}

export function IconButton({ bg, disabled, icon, label, link, onClick, padding, round, size }: Props) {
  const style: React.CSSProperties = {
    backgroundColor: bg,
    borderColor: bg,
    borderRadius: round ? 200 : 8,
    padding,
    // feste 32px aus dem CSS nur überschreiben, wenn eine Größe angegeben ist
    ...(size ? { height: "auto", width: "auto" } : {}),
  };

  const image = icon && (
    <img
      alt=""
      src={icon}
      width={size}
      height={size}
      style={size ? { display: "block", flexShrink: 0, height: size, width: size } : undefined}
    />
  );

  // Als Link direkt ein <a> rendern (kein <button> im Link – sonst fehlt Screenreadern der Name)
  if (link) return (
    <Link
      aria-label={label ?? "Link zum Social Media-Profil von LOEWE Hand. Werk."}
      className={disabled ? `${styles.iconButton} ${styles.disabled}` : styles.iconButton}
      href={link}
      rel="noopener noreferrer"
      style={style}
      target="_blank"
    >
      {image}
    </Link>
  );

  return (
    <button
      aria-label={label}
      className={disabled ? `${styles.iconButton} ${styles.disabled}` : styles.iconButton}
      disabled={disabled}
      onClick={onClick}
      style={style}
      type="button"
    >
      {image}
    </button>
  );
}
