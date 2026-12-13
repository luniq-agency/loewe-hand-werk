import styles from "./Buttons.module.css"
import Link from "next/link";

interface Props {
    disabled?: boolean;
    label?: string;
    link?: string;
    loading?: boolean;
    /** primary = schwarzer Standard-Button mit Rahmen und Regenbogen-Hover (wie ButtonBorder) */
    mode?: 'primary' | 'secondary' | 'tertiary';
    onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
    size?: 'small' | 'medium' | 'large';
    type?: 'button' | 'reset' | 'submit';
    width?: string | number;
}

// Secondary/Tertiary wie bisher
const modeStyles: Record<'secondary' | 'tertiary', React.CSSProperties> = {
    secondary: { backgroundColor: 'var(--button-secondary)', borderColor: 'var(--button-secondary)', color: 'white' },
    tertiary: { backgroundColor: 'var(--button-tertiary)', borderColor: 'var(--button-tertiary)', color: 'var(--foreground)' }
};

const sizeStyles: Record<NonNullable<Props['size']>, React.CSSProperties> = {
    large: { borderRadius: 200, fontSize: 16, padding: '12px 24px' },
    medium: { borderRadius: 8, fontSize: 14, padding: '8px 16px' },
    small: { borderRadius: 8, fontSize: 12, padding: '6px 12px' },
};

// Primary nutzt die globalen button-Styles (schwarz, Versalien, 0.75rem 2rem) – nur small/large passen Größe an
const primarySizeStyles: Record<NonNullable<Props['size']>, React.CSSProperties> = {
    large: { fontSize: '1rem', padding: '1rem 2.5rem' },
    medium: {},
    small: { fontSize: '0.8rem', padding: '0.5rem 1.25rem' },
};

export default function Button({ disabled, label, link, mode = 'primary', onClick, size = 'medium', type = 'button', width = "fit-content" }: Props) {
    const disabledClass = disabled ? ` ${styles.disabled}` : '';

    const button = mode === 'primary'
        ? (
            <div className="button-wrapper" style={{ width }}>
                <button
                    className={`${styles.button} ${styles.buttonDefault} rainbow-btn${disabledClass}`}
                    disabled={disabled}
                    onClick={onClick}
                    style={{ ...primarySizeStyles[size], width: '100%' }}
                    type={type}
                >
                    <span>{label}</span>
                </button>
            </div>
        )
        : (
            <button
                className={`${styles.button}${disabledClass}`}
                disabled={disabled}
                onClick={onClick}
                style={{ ...modeStyles[mode], ...sizeStyles[size], width }}
                type={type}
            >
                {label}
            </button>
        );

    if (link) return <Link href={link} style={{ width }}>{button}</Link>;

    return button;
}
