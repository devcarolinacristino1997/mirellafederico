import Contact from '../../microComponents/Contact/Contact';
import styles from './Contacts.module.scss'

function Contacts() {
    return (
        <section className={styles.contacts} id="contacts">
            <h3 className='body-xl'>Contatti</h3>
            <div className={styles.wrapper}>
                <Contact name="Mirella" phone="3280698411"/>
                <Contact name="Federico" phone="3936277619" />
            </div>
        </section>
    )
}

export default Contacts;