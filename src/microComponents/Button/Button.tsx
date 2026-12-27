import styles from './Button.module.scss'
import type { ButtonHTMLAttributes, MouseEventHandler } from 'react'

// import.meta.glob è una funzione di Vite che trova i file corrispondenti a un percorso e crea una mappa
const iconAssets = import.meta.glob('../../assets/icons/*.svg', {
    eager: true, // caricarle subito
    import: 'default',
    query: '?url', //trattarle come url
})

interface ButtonProps {
    message: string;
    customClass?: string;
    classIcon?: string;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
}

function Button({ message, customClass, classIcon, onClick, type}: ButtonProps) {
    const iconPath = classIcon ? iconAssets[`../../assets/icons/${classIcon}.svg`] : undefined

    return (
        <button type={type? type : 'button'} className={[styles.button, customClass && styles[customClass]].filter(Boolean).join(' ')} onClick={onClick}>
            <span>{message}</span>
            {iconPath && <img className={classIcon} src={iconPath} alt={`icona ${classIcon}`} />}
        </button>
    )
}

export default Button;