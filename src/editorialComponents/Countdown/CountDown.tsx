import styles from './Countdown.module.scss'

function CountDown() {
    return (
        <>
            <section className={`${styles.countdown} tac`} id="countdown">
                <div className={styles.texts}>
                    <h2 className={`${styles.title} h1-unicase`}>Non vediamo l'ora!</h2>
                    <p className="body-xl">Ci sono occasioni che diventano speciali grazie alle persone con cui le condividiamo. <br/> Siamo felici di vivere questo momento insieme a voi.</p>
                </div>
                <div className="wrapper">
                    <div className="countdown-item">
                        <CountdownItems />
                    </div>
                </div>
            </section>
        </>
    )
}

export default CountDown

function CountdownItems() { 
    const date = [
        { label: "Days", value: 0 },
        { label: "Hours", value: 0 },
        { label: "Minutes", value: 0 },
        { label: "Seconds", value: 0 }
    ];
    return (
        <>
            <div className="countdown-item">
                <span className="countdown-number">{date[0].value.toString().padStart(2, '0')}</span>
                <span className="countdown-label">{date[0].label}</span>
            </div>
        </>
    )
}