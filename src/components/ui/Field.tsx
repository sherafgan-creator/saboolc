import type { InputHTMLAttributes } from 'react'

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }

export function Field({ label, hint, id, className = '', ...props }: FieldProps) {
  const fieldId = id ?? props.name
  return (
    <div className="field">
      <label className="field__label" htmlFor={fieldId}>{label}{props.required && <span className="required-mark"> *</span>}</label>
      <input id={fieldId} className={`field__input ${className}`.trim()} {...props} />
      {hint && <span className="field__hint">{hint}</span>}
    </div>
  )
}