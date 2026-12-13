import styles from './FormGroup.module.scss'
import type { InputHTMLAttributes } from 'react'

interface FormGroupProps {
    type: InputHTMLAttributes<HTMLInputElement>['type'] | 'textarea';
    labelContent: string;
    name: string;
    className?: 'small';
    required?: boolean;
    placeholder?: string;
}


function FormGroup({ type, labelContent, name, className, required, placeholder }: FormGroupProps) {
    return (
        <div className={[styles.formgroup, className && styles[className]].filter(Boolean).join(' ')}>
            <label className="body-light" htmlFor={name}>{labelContent}:</label>
            {type === 'textarea' ? (
                <textarea id={name} name={name} required={required} placeholder={placeholder} />
            ) : (
                <input type={type} id={name} name={name} required={required} placeholder={placeholder} />
            )}
        </div>
    )
}

export default FormGroup