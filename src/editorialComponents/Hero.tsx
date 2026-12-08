import heroImage from '../assets/images/hero.jpg'

function Hero() {
    return (
        <>
            <section className="hero">
                <h2>Il piacere di ritrovarsi</h2>
                <p>Siamo felici di condividere con voi questa occasione.</p>
                <img src={heroImage} alt="Mirella e Federico" />
            </section>
        </>
    )
}

export default Hero