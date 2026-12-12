import styles from './Button.module.scss'

interface ButtonProps {
    message: string;
    customClass?: string;
}

function Button({ message, customClass }: ButtonProps) {
    return (
        <button className={[styles.button, customClass && styles[customClass]].filter(Boolean).join(' ')}>
            {message}
        </button>
    )
}

export default Button;