import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { brand } from '../data/site'
import './pages.css'

type FormData = {
  name: string
  email: string
  organisation: string
  subject: string
  message: string
}

type Errors = Partial<Record<keyof FormData, string>>

const subjects = [
  'Product enquiry',
  'Plans and Subscription',
  'Document processing setup',
  'AI analyst integration',
  'Support',
  'Other',
]

const initial: FormData = {
  name: '',
  email: '',
  organisation: '',
  subject: subjects[0],
  message: '',
}

function validate(data: FormData): Errors {
  const errors: Errors = {}
  if (!data.name.trim()) errors.name = 'Please enter your name.'
  if (!data.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Please enter a valid email address.'
  if (!data.subject.trim()) errors.subject = 'Please select a subject.'
  if (!data.message.trim()) errors.message = 'Please enter your message.'
  else if (data.message.trim().length < 10) errors.message = 'Please add a little more detail.'
  return errors
}

export function Contact() {
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{ kind: 'success' | 'error' | 'in-progress'; text: string } | null>(null)

  function onChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setData((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name as keyof FormData]) return current
      const next = { ...current }
      delete next[name as keyof FormData]
      return next
    })
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (submitting) return
    setStatus(null)
    const nextErrors = validate(data)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string; code?: string }
      if (!response.ok || !result.ok) {
        if (result.code === 'CONTACT_IN_PROGRESS') {
          setStatus({ kind: 'in-progress', text: `Online form delivery is in progress. Please email ${brand.contactEmail} directly for now.` })
          return
        }
        throw new Error(typeof result.error === 'string' && result.error.trim() ? result.error : 'Your message could not be delivered. Please try again.')
      }
      setData(initial)
      setErrors({})
      setStatus({ kind: 'success', text: 'Your message has been sent. We will reply to the email address you provided.' })
    } catch (error) {
      setStatus({
        kind: 'error',
        text: error instanceof Error ? error.message : `Your message could not be delivered. Please email ${brand.contactEmail} directly.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Contact support</p>
          <h1 className="page-title">Get in touch with the Structrar team.</h1>
          <p className="section-lead">Send a question about the product, a tailored arrangement or your project workflow. We’ll reply by email.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container contact-grid">
          <div>
            <p className="section-label">Contact details</p>
            <h2 className="section-heading">A short message is enough.</h2>
            <p className="section-lead">Tell us the kind of residential project, the documents you have and the decision you are trying to make.</p>

            <div className="contact-details">
              <div>
                <p className="contact-detail-label">Support email</p>
                <p className="contact-detail-value">
                  <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
                </p>
              </div>
              <div>
                <p className="contact-detail-label">What to include</p>
                <p className="contact-detail-value">Project type, location, the records you want to review and the question you need answered.</p>
              </div>
            </div>
          </div>

          <div className="form-card">
            {status?.kind === 'success' ? (
              <div className="form-success-panel" aria-live="polite">
                <div className="success-icon"><CheckCircle2 size={28} aria-hidden="true" /></div>
                <h3>Message sent</h3>
                <p>{status.text}</p>
                <button type="button" className="text-btn" onClick={() => setStatus(null)}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                {status?.kind === 'in-progress' && (
                  <div className="contact-config-note" role="status">
                    <strong>Contact delivery in progress.</strong>
                    <p>{status.text}</p>
                  </div>
                )}

                {status?.kind === 'error' && (
                  <div className="contact-config-note" role="alert">
                    <strong>Message not sent.</strong>
                    <p>{status.text}</p>
                  </div>
                )}

                <div className="form-grid">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" className="input" type="text" autoComplete="name" value={data.name} onChange={onChange} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
                    <span className="field-error" id="name-error" role="status">{errors.name || ''}</span>
                  </div>

                  <div className={`field ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="email">Email address</label>
                    <input id="email" name="email" className="input" type="email" autoComplete="email" value={data.email} onChange={onChange} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
                    <span className="field-error" id="email-error" role="status">{errors.email || ''}</span>
                  </div>

                  <div className="field full">
                    <label htmlFor="organisation">Organisation <span className="optional-label">optional</span></label>
                    <input id="organisation" name="organisation" className="input" type="text" autoComplete="organization" value={data.organisation} onChange={onChange} />
                  </div>

                  <div className={`field full ${errors.subject ? 'has-error' : ''}`}>
                    <label htmlFor="subject">Subject</label>
                    <select id="subject" name="subject" className="select" value={data.subject} onChange={onChange} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'subject-error' : undefined}>
                      {subjects.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                    <span className="field-error" id="subject-error" role="status">{errors.subject || ''}</span>
                  </div>

                  <div className={`field full ${errors.message ? 'has-error' : ''}`}>
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" className="textarea" value={data.message} onChange={onChange} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : 'message-hint'} placeholder="Tell us what you need help with." />
                    <span className="field-hint" id="message-hint">Do not include bank details or sensitive personal information.</span>
                    <span className="field-error" id="message-error" role="status">{errors.message || ''}</span>
                  </div>
                </div>

                <div className="form-footer">
                  <p className="form-note">Enquiries are handled at {brand.contactEmail}.</p>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? <><Loader2 size={16} className="spin" aria-hidden="true" /> Sending…</> : <>Send message <ArrowRight size={16} className="btn-arrow" aria-hidden="true" /></>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
