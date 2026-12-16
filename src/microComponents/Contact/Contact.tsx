import styles from './Contact.module.scss'

interface ContactProps {
    name: string;
    phone: string;
}

function Contact({ name, phone }: ContactProps) {
    return (
        <div className={styles.contact}>
            <p className="regular">{name}</p>
            <p className="light">{phone}</p>
        </div>
        
    )} 
export default Contact;