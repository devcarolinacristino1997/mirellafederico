interface ContactProps {
    name: string;
    email: string;
    phone: string;
}

function Contact({ name, email, phone }: ContactProps) {
    return (
        <a href={`mailto:${email}?subject=Contatto&body=Ciao ${name},`} className="contact">
            <p className="contact-name">{name}</p>
            <p className="contact-email">{email}</p>
            <p className="contact-phone">{phone}</p>
        </a>
        
    )}
export default Contact;