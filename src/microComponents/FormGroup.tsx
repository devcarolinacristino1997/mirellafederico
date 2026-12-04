interface formGroupProps {
    type: string;
    labelContent: string;
    name: string;
    className?: string;
    required?: boolean;
    placeholder?: string;
}


function FormGroup({ type, labelContent, name, className, required, placeholder }: formGroupProps) {
    return (
        <div className={`form-group ${className || ''}`}>
            <label htmlFor={name}>{labelContent}:</label>
            <input type={type} id={name} name={name} required={required} placeholder={placeholder} />
        </div>
    )
}

export default FormGroup