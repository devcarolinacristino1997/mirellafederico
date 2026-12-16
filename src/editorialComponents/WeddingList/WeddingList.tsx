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
                <p className="body-xl">Il regalo più bello sarà avervi accanto in questo giorno così importante per noi. <br/>
                    Se desiderate farci un pensiero, saremo felici di portare un po' di voi nei luoghi che sogniamo di scoprire insieme.</p>
                <button type="button" className={styles.info} onClick={copyClipBoard} aria-label="Clicca per copiare l'iban">
                    <p className="regular uppercase">Iban</p>
                    <p className="body">Gargano Federico Antonio</p>
                    <p className="body"> <span data-iban>IT28W0200815906000420108351</span> | Unicredit Bank</p>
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
