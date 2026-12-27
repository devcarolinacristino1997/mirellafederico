import FormGroup from '../FormGroup/FormGroup';

// nome solo se plus, bambino solo le plus, allergie

interface FormGuestProps {
    plusPerson: boolean;
    index: number;
}

function FormGuest({ plusPerson, index }: FormGuestProps) {
    const personNumber = plusPerson ? index : 1;

    return (
        <>
            {plusPerson && (
                <>
                    <FormGroup
                        type="text"
                        labelContent={`Nome accompagnatore ${personNumber}`}
                        name={`name-${index}`}
                        required={true}
                        placeholder={`Nome accompagnatore ${personNumber}`}
                    />
                    <FormGroup
                        type="checkbox"
                        labelContent={`L'accompagnatore ${personNumber} è un bambino`}
                        name={`child-${index}`}
                        required={false}
                    />
                </>
            )}
            <FormGroup
                type="textarea"
                labelContent={
                    plusPerson
                        ? `Allergie o intolleranze dell'accompagnatore ${personNumber}`
                        : "Allergie o intolleranze di chi sta facendo l'iscrizione"
                }
                name={plusPerson ? `notes-${index}` : 'notes'}
                required={false}
                placeholder="Inserisci eventuali allergie o intolleranze, es. crostacei, proteine del latte, arachidi e frutta secca"
            />
        </>
    )
}

export default FormGuest