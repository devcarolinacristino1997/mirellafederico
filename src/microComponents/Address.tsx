
interface AddressProps {
    address: {
        name: string;
        address: string;
        url: string;
    };
}

function Address({ address }: AddressProps) {
    return (
        <div className="text-image__addresse">
            <div className="text-image__addresse">
                <i></i>
                <div className="text-image__address_text">
                    <p>{address.name}</p>
                    <p>{address.address}</p>
                    <a href={address.url} target="_blank" rel="noopener noreferrer">Visualizza sulle mappe</a>
                </div>
            </div>
        </div>
    )
}

export default Address