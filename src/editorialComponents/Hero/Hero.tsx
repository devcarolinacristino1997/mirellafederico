import styles from './Hero.module.scss'
import Button from '../../microComponents/Button/Button'
import heroImage from '../../assets/images/hero.jpg'
import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'


function scroll(heroHtml: HTMLElement | null) {
    const myTop = heroHtml?.scrollHeight
    console.log(heroHtml)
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
            y: -8,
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
                <h2>Il piacere di ritrovarsi</h2>
                <p className="body-xl">Siamo felici di condividere con voi questa occasione.</p>
                <picture>
                    <img src={heroImage} alt="Mirella e Federico" />
                </picture>
                <Button message='Scopri' customClass='discover' classIcon='arrow' onClick={(event) => scroll(event.currentTarget.parentElement)}></Button>
            </section>
        </>
    )
}

export default Hero