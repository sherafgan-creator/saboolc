import { ArrowRight, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BrandMark } from '../components/BrandMark'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

function GoogleMark() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" className="google-mark"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.42 38.08 46.98 31.95 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.88 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
}

export function LoginPage() {
  const navigate = useNavigate()
  return (
    <main className="login-page">
      <div className="login-page__ambient login-page__ambient--one" />
      <div className="login-page__ambient login-page__ambient--two" />
      <div className="login-content">
        <div className="login-overline"><span className="overline-dot" /> STUDENT SERVICES PORTAL</div>
        <Card className="login-card">
          <div className="login-card__topline"><span className="login-card__seal"><BrandMark /></span><span className="login-card__session">STUDENT PORTAL</span></div>
          <div className="login-card__body">
            <p className="eyebrow">M.H. Saboo Siddik College</p>
            <h1>M.H. Saboo Siddik<br /><span>LC Application</span></h1>
            <p className="login-description">For the Students who have completed graduation can apply for LC</p>
            <div className="login-divider"><span>GET STARTED</span></div>
            <Button className="google-button" variant="outline" onClick={() => navigate('/application')}><GoogleMark /> <span>Sign in with Google</span><ArrowRight size={17} className="google-button__arrow" /></Button>
            <div className="login-note"><ShieldCheck size={16} /><span>Secure access for college students</span></div>
          </div>
        </Card>
        <p className="login-footer">M.H. Saboo Siddik College of Engineering <span>·</span> Student Services</p>
      </div>
    </main>
  )
}