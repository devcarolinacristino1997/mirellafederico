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
            text: "La cerimonia si svolgerà nella Chiesa di Santa Maria del Casale, a Brindisi, una delle testimonianze più affascinanti dell'architettura medievale pugliese.",
            imageUrl: churchImage,
            addresses: [
                {
                    name: "CHIESA DI SANTA MARIA DEL CASALE (parcheggio in loco)",
                    address: "Contrada Baroncino, 3, 72100 Brindisi BR",
                    url: "https://maps.app.goo.gl/fepdsVDd5HKJjds79",
                }
            ]
        }
    } else {
        values = {
            title: "Ricevimento",
            text: "Dopo la cerimonia, i festeggiamenti continueranno presso la Masseria Le Torri, tra brindisi, sorrisi e momenti da ricordare.",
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
                {isCeremony && <p className="body">{values.time}</p>}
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