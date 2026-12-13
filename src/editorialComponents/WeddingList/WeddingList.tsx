import styles from './WeddingList.module.scss'
import type { MouseEventHandler } from 'react'
import icon from '../../assets/icons/copy.svg'

function WeddingList() {
    const copyClipBoard: MouseEventHandler<HTMLButtonElement> = async (event) => {
        const copyText = event.currentTarget.querySelector('[data-iban]')?.textContent?.trim()

        if (!copyText) return

        try {
            await navigator.clipboard.writeText(copyText)
            alert(`IBAN copiato: ${copyText}`)
        } catch {
            alert(`Copia non riuscita. Puoi copiare manualmente questo IBAN: ${copyText}`)
        }
    }

    return (
        <section className={styles.weddinglist} id="weddinglist">
            <div className={styles.wrapper}>
                <h2 className="h1-unicase">Lista nozze</h2>
                <p className="body-xl">Il regalo più grande è festeggiare insieme a tutti voi. <br/> La vostra presenza è per noi il dono più prezioso. L'unica lista che abbiamo fatto è quella dei posti che vogliamo vedere insieme. Se vi va di regalarci un tramonto in più, siete i benvenuti.</p>
                <button type="button" className={styles.info} onClick={copyClipBoard} aria-label="Clicca per copiare l'iban">
                    <p className="regular uppercase">Iban</p>
                    <p className="body-light">Mirella e Federico</p>
                    <p className="body-light" data-iban>IT91 C036 6901 6004 7029 3631 627</p>
                    <p className={`${styles.copy} regular underline`}>
                        <img src={icon} alt="icona copua"/>
                        <span>Clicca per copiare l'iban</span>
                    </p>
                </button>
            </div>
        </section>
    )
}

export default WeddingList
