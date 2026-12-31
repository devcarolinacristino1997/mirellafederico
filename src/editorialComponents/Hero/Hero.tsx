import styles from './Hero.module.scss'
import Button from '../../microComponents/Button/Button'
import Picture from '../../microComponents/Picture/Picture'
import heroImage from '../../assets/images/baia-grande.jpeg'
import heroMobileImage from '../../assets/images/baia-piccola.jpeg'
import logoImage from '../../../public/favicon.svg'
import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'


function scroll(heroHtml: HTMLElement | null) {
    const myTop = heroHtml?.scrollHeight
    window.scrollTo({
        top: myTop,
        behavior: "smooth",
    })
}

function Hero() {
    const heroRef = useRef<HTMLElement>(null)

    useLayoutEffect(() => {
        const button = heroRef.current?.querySelector('button')
        if (!button) return

        const animation = gsap.to(button, {
            y: -5,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        })

        return () => {
            animation.kill()
        }
    }, [])

    return (
        <>
            <section ref={heroRef} className={`${styles.hero} tac`} id="hero">
                <Picture src={logoImage} className={styles.logo} alt="Logo federico e mirella"></Picture>
                <p className="body-xl">Un giorno speciale <br></br> insieme.</p>
                <Picture src={heroImage} mobileSrc={heroMobileImage} className={styles.image} alt="“Baia e Porto di Brindisi” 1789 – Jakob Philipp Hackert"></Picture>
                <div className={styles.actions}>
                    <Button message='Scopri' customClass='discover' classIcon='arrow' onClick={() => scroll(heroRef.current)}></Button>
                    <p className={styles.ai}>Dettaglio "Baia e Porto di Brindisi" (1789) Jakob Philipp Hackert.</p>
                </div>
            </section>
        </>
    )
}

export default Hero