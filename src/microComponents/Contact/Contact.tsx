import styles from './Contact.module.scss'

interface ContactProps {
    name: string;
    email: string;
    phone: string;
}

function Contact({ name, email, phone }: ContactProps) {
    return (
        <div className={styles.contact}>
            <p className={`${styles.label} regular`}>{name}</p>
            <p className={styles.phone}>{phone}</p>
            <a href={`mailto:${email}?subject=Contatto&body=Ciao ${name},`} className={`${styles.label} light`}>{email}</a>
        </div>
        
    )} 
export default Contact;