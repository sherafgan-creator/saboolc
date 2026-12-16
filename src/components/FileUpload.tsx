import { FileCheck2, FileUp, FileWarning, X } from 'lucide-react'
import { useRef } from 'react'

type FileUploadProps = {
  id: string
  label: string
  description: string
  file: File | null
  onChange: (file: File | null, error: string) => void
  required?: boolean
}

export function FileUpload({ id, label, description, file, onChange, required = true }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFile(next: File | undefined) {
    if (!next) return
    if (next.type !== 'application/pdf' && !next.name.toLowerCase().endsWith('.pdf')) {
      onChange(null, 'Please select a PDF document.')
      if (inputRef.current) inputRef.current.value = ''
      return
    }
    if (next.size > 10 * 1024 * 1024) {
      onChange(null, 'File size must be 10 MB or less.')
      if (inputRef.current) inputRef.current.value = ''
      return
    }
    onChange(next, '')
  }

  return (
    <div className="upload-field">
      <div className="upload-field__heading">
        <label htmlFor={id} className="field__label">{label}{required && <span className="required-mark"> *</span>}</label>
        <span className="upload-field__format">PDF · Max 10 MB</span>
      </div>
      {file ? (
        <div className="file-selected">
          <span className="file-selected__icon"><FileCheck2 size={20} /></span>
          <span className="file-selected__name"><strong>{file.name}</strong><small>{(file.size / (1024 * 1024)).toFixed(2)} MB · Ready to upload</small></span>
          <button type="button" className="icon-button" aria-label={`Remove ${label}`} onClick={() => { onChange(null, ''); if (inputRef.current) inputRef.current.value = '' }}><X size={18} /></button>
        </div>
      ) : (
        <label className="upload-dropzone" htmlFor={id}>
          <span className="upload-dropzone__icon"><FileUp size={21} /></span>
          <span className="upload-dropzone__copy"><strong>Choose a file <em>or drag it here</em></strong><small>{description}</small></span>
          <span className="upload-dropzone__browse">Browse</span>
        </label>
      )}
      <input ref={inputRef} id={id} type="file" accept="application/pdf,.pdf" className="sr-only" onChange={event => handleFile(event.target.files?.[0])} />
      {!file && <p className="upload-field__helper">Only PDF files are accepted.</p>}
    </div>
  )
}