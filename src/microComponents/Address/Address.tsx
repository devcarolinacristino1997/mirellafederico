import icon from '../../assets/icons/position.svg'
import styles from './Address.module.scss'

interface AddressProps {
    address: {
        name: string;
        address: string;
        url: string;
    };
}

function Address({ address }: AddressProps) {
    return (
        <div className={styles.address}>
            <div className={styles.wrapper}>
                <img src={icon} alt="positon icon" />
                <div>
                    <p className="body-light">{address.name}</p>
                    <p className="body-light">{address.address}</p>
                </div>
            </div>
                <a className={`${styles.link} body-light`} href={address.url} target="_blank" rel="noopener noreferrer">Visualizza sulle mappe</a>
        </div>
    )
}

export default Address