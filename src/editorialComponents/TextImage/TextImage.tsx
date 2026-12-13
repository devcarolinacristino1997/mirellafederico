import styles from './TextImage.module.scss'
import Picture from '../../microComponents/Picture/Picture'
import Address from "../../microComponents/Address/Address";
import churchImage from "../../assets/images/chiesa.jpg";
import receptionImage from "../../assets/images/location.png";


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
            title: "Cerimonia",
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
            title: "Ricevimento",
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

        <section className={styles.textImage} id={location}>
            <div className={styles.texts}>
                <h2 className="h1-unicase">{values.title}</h2>
                {isCeremony && <p className="body-light">{values.time}</p>}
                <p className={`${styles.paragaph} body-xl`}>{values.text}</p>
                {values.addresses && (
                    <div className={styles.addresses}>
                        {values.addresses.map((address) => (
                            <Address key={address.url} address={address} />
                        ))}
                    </div>
                )}
            </div>
            <Picture src={values.imageUrl} className={styles.image} alt={values.title}></Picture>
        </section>

    )
}

export default TextImage 