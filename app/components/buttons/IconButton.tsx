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
  onClick?: (e: any) => void;
  padding?: string | number;
  round?: boolean;
  /** Größe des Icons in px – der Button wächst inkl. padding mit */
  size?: number;
}

export function IconButton({ bg, disabled, icon, label, link, onClick, padding, round, size }: Props) {
  const button = (
    <button
      aria-label={link ? undefined : label}
      className={disabled ? `${styles.iconButton} ${styles.disabled}` : styles.iconButton}
      disabled={disabled}
      onClick={onClick}
      style={{
        backgroundColor: bg,
        borderColor: bg,
        borderRadius: round ? 200 : 8,
        padding,
        // feste 32px aus dem CSS nur überschreiben, wenn eine Größe angegeben ist
        ...(size ? { height: "auto", width: "auto" } : {}),
      }}
      type="button"
    >
      {icon && (
        <img
          alt=""
          src={icon}
          style={size ? { display: "block", flexShrink: 0, height: size, width: size } : undefined}
        />
      )}
    </button>
  );

  if (link) return (
    <Link aria-label={label ?? "Link zum Social Media-Profil von LOEWE Hand. Werk."} href={link} target="_blank" rel="noopener noreferrer">
      {button}
    </Link>
  );

  return button;
}
