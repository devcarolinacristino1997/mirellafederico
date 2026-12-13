

function CountDown() {
    return (
        <>
            <section className="countdown" id="countdown">
                <h2>Non vediamo l'ora!</h2>
                <p>We are so excited to celebrate this special moment in our lives with our closest family and friends.</p>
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