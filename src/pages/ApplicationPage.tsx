import { useRef, useState, type DragEvent, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock3, FileText, FileUp, GraduationCap, Info, LogOut, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BrandMark } from '../components/BrandMark'
import { FileUpload } from '../components/FileUpload'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Field } from '../components/ui/Field'

type UploadKey = 'idCard' | 'marksheet' | 'feeReceipt'
type UploadState = Record<UploadKey, File | null>
type HashState = Record<UploadKey, string | null>
const branches = ['Computer Engineering', 'Civil Engineering', 'Mechanical Engineering', 'Mech-Automobile Engineering', 'Information Technology', 'Artificial Intelligence and Machine Learning', 'Internet of Things and Cyber Security', 'Blockchain']
const emptyFiles: UploadState = { idCard: null, marksheet: null, feeReceipt: null }
const emptyHashes: HashState = { idCard: null, marksheet: null, feeReceipt: null }

export function ApplicationPage() {
  const navigate = useNavigate()
  const [files, setFiles] = useState<UploadState>(emptyFiles)
  const fileHashes = useRef<HashState>(emptyHashes)
  const [fileErrors, setFileErrors] = useState<Partial<Record<UploadKey, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')
  const [selectedBranch, setSelectedBranch] = useState('')
  const [draggedBranch, setDraggedBranch] = useState('')

  async function updateFile(key: UploadKey, file: File | null, error: string) {
    if (error || !file) {
      setFiles(current => ({ ...current, [key]: null }))
      fileHashes.current = { ...fileHashes.current, [key]: null }
      setFileErrors(current => ({ ...current, [key]: error }))
      return
    }
    const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
    const fingerprint = Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, '0')).join('')
    const duplicate = (Object.entries(fileHashes.current) as [UploadKey, string | null][]).some(([otherKey, otherHash]) => otherKey !== key && otherHash === fingerprint)
    if (duplicate) {
      setFiles(current => ({ ...current, [key]: null }))
      fileHashes.current = { ...fileHashes.current, [key]: null }
      setFileErrors(current => ({ ...current, [key]: 'This PDF is already selected for another document. Please choose a different file.' }))
      return
    }
    setFiles(current => ({ ...current, [key]: file }))
    fileHashes.current = { ...fileHashes.current, [key]: fingerprint }
    setFileErrors(current => ({ ...current, [key]: '' }))
  }

  function handleBranchDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    const droppedBranch = event.dataTransfer.getData('text/plain') || draggedBranch
    if (branches.includes(droppedBranch)) {
      setSelectedBranch(droppedBranch)
    }
    setDraggedBranch('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')
    if (!selectedBranch) {
      setFormError('Please select your engineering branch.')
      return
    }
    if (Object.values(files).some(file => !file)) {
      setFormError('Please upload all three different PDF documents before continuing.')
      return
    }
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="application-page">
      <header className="site-header"><div className="site-header__inner">
        <div className="site-brand"><BrandMark compact /><span><strong>M.H. Saboo Siddik</strong><small>COLLEGE OF ENGINEERING</small></span></div>
        <div className="header-actions"><span className="prototype-tag"><span /> Prototype mode</span><button className="header-exit" onClick={() => navigate('/login')}><LogOut size={16} /><span>Exit</span></button></div>
      </div></header>
      <div className="application-shell">
        <button className="back-link" onClick={() => submitted ? setSubmitted(false) : navigate('/login')}><ArrowLeft size={16} /> {submitted ? 'Back to application' : 'Back to sign in'}</button>
        <div className="application-intro">
          <div className="application-intro__icon"><GraduationCap size={25} /></div>
          <div><p className="eyebrow">STUDENT SERVICES / LEAVING CERTIFICATE</p><h1>Leaving Certificate <span>Application</span></h1><p>{submitted ? 'Track the progress of your Leaving Certificate application.' : 'Complete the details below to submit your LC application.'}</p></div>
        </div>
        <div className="application-layout">
          <div className="form-column">
            {submitted ? <Card className="status-card">
              <div className="status-card__heading"><div><p className="eyebrow">APPLICATION TRACKER</p><h2>Application status</h2><p>Your application progress will appear here.</p></div><span className="status-pill"><span /> In progress</span></div>
              <div className="status-summary"><span className="status-summary__icon"><CheckCircle2 size={22} /></span><div><strong>Application details completed</strong><span>Your form is ready for the college review process.</span></div></div>
              <div className="status-steps" aria-label="Application progress">
                <div className="status-step status-step--complete"><span className="status-step__marker"><Check size={16} /></span><div className="status-step__content"><div><h3>Application received</h3><span className="status-step__state">Completed</span></div><p>Your application details and required documents have been added in this prototype.</p></div></div>
                <div className="status-step status-step--current"><span className="status-step__marker"><Clock3 size={16} /></span><div className="status-step__content"><div><h3>Document verification</h3><span className="status-step__state">Current stage</span></div><p>The college office will verify your ID card, final year marksheet, and fee receipt.</p></div></div>
                <div className="status-step status-step--pending"><span className="status-step__marker"><span>3</span></span><div className="status-step__content"><div><h3>College approval</h3><span className="status-step__state">Upcoming</span></div><p>Your application will move here after document verification.</p></div></div>
                <div className="status-step status-step--pending"><span className="status-step__marker"><span>4</span></span><div className="status-step__content"><div><h3>Leaving certificate issued</h3><span className="status-step__state">Upcoming</span></div><p>You will be notified when your LC is ready for collection.</p></div></div>
              </div>
              <div className="status-demo-note"><Info size={17} /><p><strong>Prototype status:</strong> This is sample progress for the frontend preview. Your information and PDFs are not sent to the college, and status updates are not connected to a backend yet.</p></div>
            </Card> : <form onSubmit={handleSubmit}>
              <Card className="form-card">
                <div className="form-section-heading"><span className="section-icon"><UserRound size={19} /></span><div><h2>Student information</h2><p>Enter your details as they appear in college records.</p></div><span className="section-number">01</span></div>
                <div className="form-grid">
                  <Field label="Full Name" name="fullName" placeholder="Enter your full name" autoComplete="name" required />
                  <Field label="Mobile Number" name="mobile" type="tel" placeholder="+91 98765 43210" autoComplete="tel" pattern="[+0-9\\s-]{10,15}" required />
                  <Field label="G.R. Number" name="grNumber" placeholder="Enter your G.R. number" required />
                  <Field label="Year of Admission" name="admissionYear" type="number" placeholder="e.g. 2022" min="1990" max="2026" required />
                  <Field label="Course" name="course" placeholder="e.g. Bachelor of Engineering" required />
                </div>
                <div className="branch-picker">
                  <div className="branch-picker__heading"><label className="field__label">Branch <span className="required-mark">*</span></label><span>Drag a branch into the selection area, or tap to choose.</span></div>
                  <div className="branch-options" aria-label="Available engineering branches">
                    {branches.map(branch => <button type="button" key={branch} draggable onDragStart={event => { setDraggedBranch(branch); event.dataTransfer.setData('text/plain', branch); event.dataTransfer.effectAllowed = 'copy' }} onClick={() => setSelectedBranch(branch)} className={`branch-option ${selectedBranch === branch ? 'branch-option--selected' : ''}`} aria-pressed={selectedBranch === branch}><span className="branch-option__grip">⠿</span>{branch}</button>)}
                  </div>
                  <div className={`branch-dropzone ${selectedBranch ? 'branch-dropzone--filled' : ''}`} onDragOver={event => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy' }} onDrop={handleBranchDrop} onClick={() => { if (selectedBranch) setSelectedBranch('') }} role="region" aria-label="Selected branch drop area">
                    {selectedBranch ? <><CheckCircle2 size={18} /><span><small>Selected branch</small><strong>{selectedBranch}</strong></span><em>Click to clear</em></> : <><FileUp size={19} /><span>Drop your branch here to select it</span></>}
                  </div>
                </div>
              </Card>
              <Card className="form-card documents-card">
                <div className="form-section-heading"><span className="section-icon"><FileText size={19} /></span><div><h2>Required documents</h2><p>Upload three separate, clear PDF documents.</p></div><span className="section-number">02</span></div>
                <div className="document-list">
                  <FileUpload id="id-card" label="College ID card" description="Your own college ID card PDF" file={files.idCard} onChange={(file, error) => updateFile('idCard', file, error)} />
                  {fileErrors.idCard && <p className="field-error">{fileErrors.idCard}</p>}
                  <FileUpload id="marksheet" label="Final year marksheet" description="Your final year marksheet PDF" file={files.marksheet} onChange={(file, error) => updateFile('marksheet', file, error)} />
                  {fileErrors.marksheet && <p className="field-error">{fileErrors.marksheet}</p>}
                  <FileUpload id="fee-receipt" label="Final year fee receipt" description="Your final year fee receipt PDF" file={files.feeReceipt} onChange={(file, error) => updateFile('feeReceipt', file, error)} />
                  {fileErrors.feeReceipt && <p className="field-error">{fileErrors.feeReceipt}</p>}
                </div>
                <p className="document-uniqueness"><CheckCircle2 size={15} /> Each document must be a different PDF file.</p>
              </Card>
              {formError && <p className="form-error"><Info size={16} />{formError}</p>}
              <div className="form-actions"><p><span>*</span> Required fields</p><Button type="submit" className="submit-button">Review application <ArrowRight size={17} /></Button></div>
            </form>}
          </div>
          <aside className="application-aside"><Card className="aside-card">
            <div className="aside-card__top"><span className="aside-icon"><Info size={19} /></span><h3>{submitted ? 'Application journey' : 'Before you begin'}</h3></div>
            <p>{submitted ? 'Your LC application moves through these stages before it is ready.' : 'Please keep the following ready before filling out your application.'}</p>
            <ul>{(submitted ? ['Application received', 'Document verification', 'College approval', 'LC issued'] : ['Your G.R. number and admission year', 'Your course and engineering branch', 'Three different PDF documents']).map(item => <li key={item}><CheckCircle2 size={16} /> {item}</li>)}</ul>
            <div className="aside-tip"><strong>{submitted ? 'Keep an eye on your status' : 'Document guidelines'}</strong><span>{submitted ? 'The college office will update each stage once the application workflow is connected.' : 'Each PDF should be clear, different, and no larger than 10 MB.'}</span></div>
          </Card>
          <div className="help-card"><span className="help-card__icon"><Info size={17} /></span><div><strong>Need assistance?</strong><p>For help with your LC application, please contact the college office.</p></div></div></aside>
        </div>
        <footer className="page-footer"><span>© M.H. Saboo Siddik College of Engineering</span><span>Leaving Certificate Application Portal</span></footer>
      </div>
    </main>
  )
}
