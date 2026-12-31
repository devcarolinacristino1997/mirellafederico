import styles from './Picture.module.scss'

type PictureProps = {
    className?: string;
    alt: string;
} & (
    | { src: string; mobileSrc?: string }
    | { src?: undefined; mobileSrc: string }
)

function Picture({ src, mobileSrc, className, alt }: PictureProps) {
    const fallbackSrc = src ?? mobileSrc

    return (
        <picture className={[styles.picture, className].filter(Boolean).join(' ')}>
            {mobileSrc && <source media="(max-width: 727.98px)" srcSet={mobileSrc} />}
            <img className={styles.img} src={fallbackSrc} alt={alt} />
        </picture>
    )
}

export default Picture;
