import styles from './Rspvform.module.scss';
import FormGroup from '../FormGroup/FormGroup';
import FormGuest from '../FormGuest/FormGuest';
import Button from '../Button/Button';
import { useState, type ChangeEvent, type FormEvent } from 'react';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxw71P1p3G4XZLpoB9njFUpmo-uLUcMo9-jyprFi6KVDfWdpBH4OT8cEc6Qy-gXD8tc1g/exec';

function Rspvform() {
    const [guestCount, setGuestCount] = useState(0);
    const [status, setStatus] = useState('');
    const [sending, setSending] = useState(false);

    function observeChange(event: ChangeEvent<HTMLInputElement>) {
        const value = event.currentTarget.valueAsNumber;
        setGuestCount(Number.isNaN(value) ? 0 : Math.min(10, Math.max(0, Math.floor(value))));
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault(); // evita il ricaricamento della pagina
        if (sending) return;    // evita il doppio invio
        const form = event.currentTarget;
        const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);

        setSending(true);
        setStatus('Invio in corso...');
        try {
            const res = await fetch(SCRIPT_URL, { method: 'POST', body });
            const result = await res.json();
            if (!result.ok) throw new Error('Invio rifiutato');
            form.reset();
            setGuestCount(0);
            setStatus('Grazie, conferma ricevuta!');
        } catch (error) {
            console.error(error);
            setStatus('Invio non riuscito, riprova.');
        } finally {
            setSending(false);
        } 
    }

    return (
        <div className={styles.form}>
            <p className='body'>Vi chiediamo gentilmente di confermare la vostra presenza entro il 25 aprile.</p>
            <form onSubmit={handleSubmit}>
                {/* Campo trappola invisibile contro lo spam */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px' }} />

                <FormGroup type="number" inputFunction={observeChange} id="guests" labelContent="Numero totale di partecipanti (incluso te)" name="guests" required={true} placeholder="es. 2" />
                <FormGroup type="text" labelContent="Nome" name="name" required={true} placeholder="Inserisci il tuo nome" />
                <FormGroup type="text" labelContent="Cognome" name="surname" required={true} placeholder="Inserisci il tuo cognome" />

                {Array.from({ length: guestCount }, (_, index) => (
                    <FormGuest key={index} plusPerson={index > 0} index={index} />
                ))}

                <FormGroup type="checkbox" labelContent="Cliccando la checkbox e inviando il form confermo la partecipazione al matrimonio" name="consent" required={true} />

                <Button type="submit" message="Conferma" customClass="primary" />
                <p role="status">{status}</p>
            </form>
        </div>
    );
}

export default Rspvform;