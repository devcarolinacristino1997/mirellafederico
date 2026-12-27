import styles from './FormGroup.module.scss'
import type { InputHTMLAttributes } from 'react'

interface FormGroupProps {
    type: InputHTMLAttributes<HTMLInputElement>['type'] | 'textarea';
    labelContent: string;
    name: string;
    className?: 'small';
    required?: boolean;
    placeholder?: string;
    id?: string;
    inputFunction?: InputHTMLAttributes<HTMLInputElement>['onChange'];
}


function FormGroup({ type, labelContent, name, className, required, placeholder, id, inputFunction }: FormGroupProps) {
    return (
        
        <div className={[styles.formgroup, className && styles[className]].filter(Boolean).join(' ')}>
            <label className="body" htmlFor={name}>{labelContent}:</label>
            {type === 'textarea' ? (
                <textarea id={id || name} name={name} required={required} placeholder={placeholder} />
            ) : (
                <input
                    type={type}
                    {...(type === 'number' ? { min: 1, max: 10 } : {})}
                    id={id || name}
                    name={name}
                    required={required}
                    placeholder={placeholder}
                    onChange={inputFunction}
                />
            )}
        </div>
    )
}

export default FormGroup