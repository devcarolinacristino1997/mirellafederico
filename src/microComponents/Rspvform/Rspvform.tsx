import styles from './Rspvform.module.scss';
import FormGroup from '../FormGroup/FormGroup';
import FormGuest from '../FormGuest/FormGuest';
import Button from '../Button/Button';
import { useState, type ChangeEvent, type FormEvent } from 'react';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzV3Heu9BSzeTQa2utyiJMtk-x7dx8XpteiKTav0bzk05FqVpSGO6JFGNByWXltOM7LYg/exec';
const STORAGE_KEY = 'rsvp';
const DURATA = 30 * 24 * 60 * 60 * 1000; // 30 giorni

type Riepilogo = { righe: string[]; scadenza: number };

function leggiRiepilogo(): Riepilogo | null {
    try {
        const salvato = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Riepilogo | null;
        return salvato && salvato.scadenza > Date.now() ? salvato : null;
    } catch {
        return null;
    }
}

function creaRiepilogo(body: URLSearchParams): Riepilogo {
    const righe = [
        `${body.get('name')} ${body.get('surname')}, allergie: ${body.get('notes') || 'nessuna'}`,
    ];
    for (let i = 1; i < Number(body.get('guests')); i++) {
        const bambino = body.has(`child-${i}`) ? ' (bambino)' : '';
        righe.push(`${body.get(`name-${i}`)}${bambino}, allergie: ${body.get(`notes-${i}`) || 'nessuna'}`);
    }
    return { righe, scadenza: Date.now() + DURATA };
}

function Rspvform() {
    const [guestCount, setGuestCount] = useState(0);
    const [status, setStatus] = useState('');
    const [sending, setSending] = useState(false);
    const [riepilogo, setRiepilogo] = useState(leggiRiepilogo);

    function observeChange(event: ChangeEvent<HTMLInputElement>) {
        const value = event.currentTarget.valueAsNumber;
        setGuestCount(Number.isNaN(value) ? 0 : Math.min(10, Math.max(0, Math.floor(value))));
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (sending) return;
        const body = new URLSearchParams(new FormData(event.currentTarget) as unknown as Record<string, string>);
        console.log(Object.fromEntries(body));
        setSending(true);
        setStatus('Invio in corso...');
        try {
            const res = await fetch(SCRIPT_URL, { method: 'POST', body });
            const result = await res.json();
            if (result.motivo === 'duplicato') {
                setStatus('Risulta già una conferma a questo nome. Per modifiche contattaci.');
                return;
            }
            if (!result.ok) throw new Error(result.motivo || 'Invio rifiutato');

            const nuovo = creaRiepilogo(body);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(nuovo));
            } catch {
                // browser che blocca il salvataggio: il riepilogo si vede comunque
            }
            setRiepilogo(nuovo);
        } catch (error) {
            console.error(error);
            setStatus('Invio non riuscito, riprova.');
        } finally {
            setSending(false);
        }
    }

    if (riepilogo) {
        return (
            <div className={styles.recap}>
                <p className='body-xl'>Grazie! Abbiamo ricevuto la tua conferma:</p>
                <ul>
                    {riepilogo.righe.map((riga, i) => <li className='body' key={i}>{riga}</li>)}
                </ul>
                <p className='body'>Qualcosa da correggere? <a href="#contacts" className="underline"> Scriveteci e sistemiamo tutto!</a></p>
            </div>
        );
    }

    return (
        <div className={styles.form}>
            <p className='body'>Vi chiediamo gentilmente di confermare la vostra presenza entro il 25 aprile.</p>
            <form onSubmit={handleSubmit}>
                <input name="hp_check" tabIndex={-1} autoComplete="new-password" aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px' }} />

                <FormGroup type="number" inputFunction={observeChange} id="guests" labelContent="Numero totale di partecipanti" name="guests" required={true} placeholder="es. 2" />
                <FormGroup type="text" labelContent="Nome" name="name" required={true} placeholder="Inserisci il tuo nome" />
                <FormGroup type="text" labelContent="Cognome" name="surname" required={true} placeholder="Inserisci il tuo cognome" />

                {Array.from({ length: guestCount }, (_, index) => (
                    <FormGuest key={index} plusPerson={index > 0} index={index} />
                ))}

                <Button type="submit" message="Conferma partecipazione" customClass="primary" />
                <p role="status">{status}</p>
            </form>
        </div>
    );
}

export default Rspvform;