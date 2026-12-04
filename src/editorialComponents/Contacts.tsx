import Contact from '../microComponents/Contact';

function Contacts() {
    return (
        <section className="contacts" id="contacts">
            <h3>Contatti</h3>
            <Contact name="Mirella" email="mirella.cirio@example.com" phone="344556632" />
            <Contact name="Federico" email="federico.gargano@example.com" phone="344556632" />
        </section>
    )
}

export default Contacts;