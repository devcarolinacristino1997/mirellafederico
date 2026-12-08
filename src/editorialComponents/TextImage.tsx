import Address from "../microComponents/Address";
import churchImage from "../assets/images/chiesa.jpg";
import receptionImage from "../assets/images/location.png";


interface TextImageProps {
    location: string;
}

interface AddressInfo {
    name: string;
    address: string;
    url: string;
}

interface TextImageContent {
    title: string;
    time?: string;
    text: string;
    imageUrl: string;
    addresses: AddressInfo[];
}

function TextImage({ location }: TextImageProps) {
    const isCeremony = location === "ceremony";
    let values: TextImageContent;
    if (isCeremony) {
        values = {
            title: "La Cerimonia",
            time: "Ore 16:00",
            text: "LA CERIMONIA PRENDE LUOGO PRESSO LA CHIESA DI SANTA MARIA DEL CASALE DI BRINDISI. PER FAVORE ARRIVARE LEGGERMENTE PRIMA PER TROVARE PARCHEGGIO.",
            imageUrl: churchImage,
            addresses: [
                {
                    name: "Chiesa di Santa Maria del Casale",
                    address: "Contrada Baroncino, 3, 72100 Brindisi BR",
                    url: "https://maps.app.goo.gl/fepdsVDd5HKJjds79",
                },
                {
                    name: "PARCHEGGIO DI BRINDISI ",
                    address: "Via Spalato, 47, 72100 Brindisi BR",
                    url: "https://share.google/7XIxM50035FXaJV8M",
                }
            ]
        }
    } else {
        values = {
            title: "Il Ricevimento",
            text: "JOIN US IN THE ROSE GARDEN FOR COCKTAILS, DINNER, AND AN EVENING OF CELEBRATION UNDER THE TUSCAN SKY.",
            imageUrl: receptionImage,
            addresses: [
                {
                    name: "MASSERIA LE TORRI",
                    address: "Via Prov.le Torre S.S. – Mesagne km 3.800, Torre Santa Susanna, 72028 Brindisi BR",
                    url: "https://maps.app.goo.gl/ufvwaiEUdtGWMWdcA"
                }
            ]
        }
    }

    return (
    
        <section className="text-image" id={location}>
            <div className="text-image__text">
                <h2>{values.title}</h2>
                {isCeremony && <p>{values.time}</p>}
                <p>{values.text}</p>
                {values.addresses && (
                    <div className="text-image__addresses">
                        {values.addresses.map((address) => (
                            <Address key={address.url} address={address} />
                        ))}
                    </div>
                )}
            </div>
            <div className="text-image__image">
                <img src={values.imageUrl} alt={values.title} />
            </div>
        </section>  
    
    )
}

export default TextImage 