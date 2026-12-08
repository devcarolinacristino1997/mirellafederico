interface ButtonProps {
    message: string;
    customClass?: string;
}

function Button({ message, customClass }: ButtonProps) {
    return (
        <button className={`button ${customClass || ''}`}>
            {message}
        </button>
    )
}

export default Button;