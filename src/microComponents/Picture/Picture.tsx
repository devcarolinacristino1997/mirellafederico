import styles from './Picture.module.scss'

interface PictureProps {
    src?: string;
    className?: string;
    alt: string;
}

function Picture({ src, className, alt}: PictureProps) {

    return (
        // serve per non avere una classe con scritto letteralmente "undefined"
        <picture className={[styles.picture, className].filter(Boolean).join(' ')}>
            <img className={`${styles.img}`} src={src} alt={alt} />
        </picture>
    )
}

export default Picture;