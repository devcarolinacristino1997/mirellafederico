import styles from './Rspvform.module.scss';
import FormGroup from '../FormGroup/FormGroup';
import Button from '../Button/Button';

function Rspvform() {
    return (
        <div className={styles.form}>
            <p className='body'>Vi chiediamo gentilmente di confermare la vostra presenza entro il 25 aprile.</p>
            <form>
                <FormGroup type="text" labelContent="Nome" name="name" required={true} placeholder="Inserisci il tuo nome" />

                <FormGroup type="text" labelContent="Cognome" name="surname" required={true} placeholder="Inserisci il tuo cognome" />

                <FormGroup type="tel" labelContent="Telefono" name="phone" required={true} placeholder="es. +39 333 123 4567" />

                <FormGroup type="email" labelContent="Email" name="email" required={true} placeholder="es. nome.cognome@email.com" />

                <FormGroup type="number" labelContent="Adulti" name="guests" required={true} placeholder="Numero di adulti es. 2" className="small" />

                <FormGroup type="number" labelContent="Bambini" name="children" required={false} placeholder="Numero di bambini" className="small" />

                <FormGroup type="textarea" labelContent="Allergie o intolleranze, altro da dichiarare" name="notes" required={false} placeholder="Inserisci eventuali allergie o intolleranze es. crostacei, proteine del latte" />

                <FormGroup type="checkbox" labelContent="Cliccando la checkbox e inviando il form confermo la partecipazione al matrimonio" name="consent" required={true} />

                <Button message="Conferma" customClass="primary" />

            </form>
        </div>
    )
}

export default Rspvform