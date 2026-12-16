import Contact from '../../microComponents/Contact/Contact';
import styles from './Contacts.module.scss'

function Contacts() {
    return (
        <section className={styles.contacts} id="contacts">
            <h3 className='body-xl'>Contatti</h3>
            <div className={styles.wrapper}>
                <Contact name="Mirella" email="mirella.cirio@example.com" phone="344556632" />
                <Contact name="Federico" email="federico.gargano@example.com" phone="344556632" />
            </div>
        </section>
    )
}

export default Contacts;