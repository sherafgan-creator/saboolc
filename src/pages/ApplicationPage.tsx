import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, GraduationCap, Info, LogOut, Send, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BrandMark } from '../components/BrandMark'
import { FileUpload } from '../components/FileUpload'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Field } from '../components/ui/Field'

type UploadKey = 'idCard' | 'marksheet' | 'feeReceipt'
type UploadState = Record<UploadKey, File | null>

export function ApplicationPage() {
  const navigate = useNavigate()
  const [files, setFiles] = useState<UploadState>({ idCard: null, marksheet: null, feeReceipt: null })
  const [fileErrors, setFileErrors] = useState<Partial<Record<UploadKey, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  function updateFile(key: UploadKey, file: File | null, error: string) {
    setFiles(current => ({ ...current, [key]: file }))
    setFileErrors(current => ({ ...current, [key]: error }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')
    if (Object.values(files).some(file => !file)) {
      setFormError('Please upload all three required PDF documents before continuing.')
      return
    }
    setSubmitted(true)
  }

  return (
    <main className="application-page">
      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-brand"><BrandMark compact /><span><strong>M.H. Saboo Siddik</strong><small>COLLEGE OF ENGINEERING</small></span></div>
          <div className="header-actions"><span className="prototype-tag"><span /> Prototype mode</span><button className="header-exit" onClick={() => navigate('/login')}><LogOut size={16} /><span>Exit</span></button></div>
        </div>
      </header>
      <div className="application-shell">
        <button className="back-link" onClick={() => navigate('/login')}><ArrowLeft size={16} /> Back to sign in</button>
        <div className="application-intro">
          <div className="application-intro__icon"><GraduationCap size={25} /></div>
          <div><p className="eyebrow">STUDENT SERVICES / LEAVING CERTIFICATE</p><h1>Leaving Certificate <span>Application</span></h1><p>Complete the details below to submit your LC application.</p></div>
        </div>
        <div className="application-layout">
          <div className="form-column">
            {submitted ? (
              <Card className="success-card">
                <div className="success-card__icon"><CheckCircle2 size={34} /></div>
                <p className="eyebrow">APPLICATION DETAILS CAPTURED</p>
                <h2>You're all set!</h2>
                <p>Your application has been completed in this prototype. No information or documents have been sent to the college.</p>
                <Button onClick={() => { setSubmitted(false); setFiles({ idCard: null, marksheet: null, feeReceipt: null }) }}>Submit another application <ArrowRight size={17} /></Button>
              </Card>
            ) : (
              <form onSubmit={handleSubmit}>
                <Card className="form-card">
                  <div className="form-section-heading"><span className="section-icon"><UserRound size={19} /></span><div><h2>Student information</h2><p>Enter your details as they appear in college records.</p></div><span className="section-number">01</span></div>
                  <div className="form-grid">
                    <Field label="Full name" name="fullName" placeholder="Enter your full name" autoComplete="name" required />
                    <Field label="Roll number" name="rollNumber" placeholder="e.g. 2022CO123" required />
                    <Field label="Mobile number" name="mobile" type="tel" placeholder="+91 98765 43210" autoComplete="tel" pattern="[+0-9\s-]{10,15}" required />
                    <Field label="Email address" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
                  </div>
                </Card>
                <Card className="form-card documents-card">
                  <div className="form-section-heading"><span className="section-icon"><FileText size={19} /></span><div><h2>Required documents</h2><p>Upload clear, readable PDF copies of the following documents.</p></div><span className="section-number">02</span></div>
                  <div className="document-list">
                    <FileUpload id="id-card" label="College ID card" description="Upload a scan or photo saved as PDF" file={files.idCard} onChange={(file, error) => updateFile('idCard', file, error)} />
                    {fileErrors.idCard && <p className="field-error">{fileErrors.idCard}</p>}
                    <FileUpload id="marksheet" label="Final year marksheet" description="All relevant pages in a single PDF" file={files.marksheet} onChange={(file, error) => updateFile('marksheet', file, error)} />
                    {fileErrors.marksheet && <p className="field-error">{fileErrors.marksheet}</p>}
                    <FileUpload id="fee-receipt" label="Final year fee receipt" description="Upload your final year fee payment receipt" file={files.feeReceipt} onChange={(file, error) => updateFile('feeReceipt', file, error)} />
                    {fileErrors.feeReceipt && <p className="field-error">{fileErrors.feeReceipt}</p>}
                  </div>
                </Card>
                {formError && <p className="form-error"><Info size={16} />{formError}</p>}
                <div className="form-actions"><p><span>*</span> Required fields</p><Button type="submit" className="submit-button">Review application <ArrowRight size={17} /></Button></div>
              </form>
            )}
          </div>
          <aside className="application-aside">
            <Card className="aside-card">
              <div className="aside-card__top"><span className="aside-icon"><Info size={19} /></span><h3>Before you begin</h3></div>
              <p>Please keep the following ready before filling out your application.</p>
              <ul><li><CheckCircle2 size={16} /> Your college roll number</li><li><CheckCircle2 size={16} /> An active mobile number and email</li><li><CheckCircle2 size={16} /> All three documents in PDF format</li></ul>
              <div className="aside-tip"><strong>Document guidelines</strong><span>Each PDF should be clear and no larger than 10 MB.</span></div>
            </Card>
            <div className="help-card"><span className="help-card__icon"><Info size={17} /></span><div><strong>Need assistance?</strong><p>For help with your LC application, please contact the college office.</p></div></div>
          </aside>
        </div>
        <footer className="page-footer"><span>© M.H. Saboo Siddik College of Engineering</span><span>Leaving Certificate Application Portal</span></footer>
      </div>
    </main>
  )
}