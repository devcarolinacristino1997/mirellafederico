import styles from './Rspvform.module.scss';
import FormGroup from '../FormGroup/FormGroup';
import FormGuest from '../FormGuest/FormGuest';
import Button from '../Button/Button';
import { useState, type ChangeEvent } from 'react';


function Rspvform() {
    // Restituisce un array di due parametri:
    // - lo stato(a cui assegnamo un nome)
    // - La funzione che lo aggiorna
    const [guestCount, setGuestCount] = useState(0);

    function observeChange(event: ChangeEvent<HTMLInputElement>) {
        const value = event.currentTarget.valueAsNumber;
        setGuestCount(Number.isNaN(value) ? 0 : Math.max(0, Math.floor(value)));
    }


    return (
        <div className={styles.form}>
            <p className='body'>Vi chiediamo gentilmente di confermare la vostra presenza entro il 25 aprile.</p>
            <form>
                <FormGroup type="number" inputFunction={observeChange} id="guests" labelContent="Numero totale di partecipanti (incluso te)" name="guests" required={true} placeholder="es. 2" />
               
                <FormGroup type="text" labelContent="Nome" name="name" required={true} placeholder="Inserisci il tuo nome" />

                <FormGroup type="text" labelContent="Cognome" name="surname" required={true} placeholder="Inserisci il tuo cognome" />

                {Array.from({ length: guestCount }, (_, index) => (
                    <FormGuest
                        key={index}
                        plusPerson={index > 0}
                        index={index}
                    />
                ))}

                <FormGroup type="checkbox" labelContent="Cliccando la checkbox e inviando il form confermo la partecipazione al matrimonio" name="consent" required={true} />

                <Button type="submit" message="Conferma" customClass="primary" />

            </form>
        </div>
    )
}

export default Rspvform
