import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Copy } from 'lucide-react'
import { brand } from '../data/site'
import './pages.css'

type FormData = {
  name: string
  email: string
  organisation: string
  interest: string
  message: string
}

type Errors = Partial<Record<keyof FormData, string>>

const initial: FormData = {
  name: '',
  email: '',
  organisation: '',
  interest: 'A tailored subscription',
  message: '',
}

function validate(data: FormData): Errors {
  const errors: Errors = {}
  if (!data.name.trim()) errors.name = 'Please enter your name.'
  if (!data.email.trim()) errors.email = 'Please enter an email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Please enter a valid email address.'
  if (!data.message.trim()) errors.message = 'Tell us what you would like to discuss.'
  return errors
}

function composeMessage(data: FormData): string {
  return [
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Organisation: ${data.organisation.trim() || 'Not stated'}`,
    `Interest: ${data.interest}`,
    '',
    data.message.trim(),
  ].join('\n')
}

export function Contact() {
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState<FormData | null>(null)
  const [copied, setCopied] = useState(false)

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

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors = validate(data)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitted(data)
    setCopied(false)

    if (brand.contactEmail) {
      const subject = encodeURIComponent(`Structrar enquiry — ${data.interest}`)
      const body = encodeURIComponent(composeMessage(data))
      window.location.href = `mailto:${brand.contactEmail}?subject=${subject}&body=${body}`
      return
    }

    void navigator.clipboard?.writeText(composeMessage(data)).then(() => setCopied(true)).catch(() => setCopied(false))
  }

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Contact the team</p>
          <h1 className="page-title">Talk through what your project actually needs.</h1>
          <p className="section-lead">
            Ask about tailored access, document processing, or an AI setup for your team. This is a conversation about scope, not a checkout flow.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container contact-grid">
          <div>
            <p className="section-label">Before you write</p>
            <h2 className="section-heading">A useful message does not need to be long.</h2>
            <p className="section-lead">
              Tell us the kind of residential project, the documents you have, and the decision you are trying to make. If you already have a BOQ or quotation, describe it instead of pasting sensitive numbers into this form.
            </p>

            <div className="contact-details">
              <div>
                <p className="contact-detail-label">Direct email</p>
                <p className="contact-detail-value">
                  {brand.contactEmail ? (
                    <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
                  ) : (
                    <span>Not published for this deployment yet.</span>
                  )}
                </p>
              </div>
              <div>
                <p className="contact-detail-label">What happens next</p>
                <p className="contact-detail-value">
                  We discuss your workflow, confirm what the current build can and cannot do, and outline what a tailored arrangement would involve. No prices are listed here and no payment is taken on this site.
                </p>
              </div>
              <div>
                <p className="contact-detail-label">Need to start now?</p>
                <p className="contact-detail-value">
                  The <a href="/workspace">free workspace</a> is open without an account. You can analyse a project and export your records while you wait for a reply.
                </p>
              </div>
            </div>
          </div>

          <div className="form-card">
            {!brand.contactEmail && (
              <div className="contact-config-note" role="status">
                <strong>No public contact address is configured.</strong>
                <p>
                  Submitting will prepare a message you can copy and send through your usual channel. A deployment owner can set <code>VITE_CONTACT_EMAIL</code> to enable a direct email draft.
                </p>
              </div>
            )}

            {submitted ? (
              <div className="form-success-panel" aria-live="polite">
                <div className="success-icon"><CheckCircle2 size={28} aria-hidden="true" /></div>
                <h3>{brand.contactEmail ? 'Your message is ready to send.' : 'Your message is ready to copy.'}</h3>
                <p>
                  {brand.contactEmail
                    ? `Your email app should have opened with a draft addressed to ${brand.contactEmail}. If it did not open, copy the text below and send it yourself.`
                    : copied
                      ? 'The message was copied to your clipboard.'
                      : 'Copy the text below and send it through your usual channel.'}
                </p>
                <pre className="message-preview">{composeMessage(submitted)}</pre>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    void navigator.clipboard?.writeText(composeMessage(submitted)).then(() => setCopied(true)).catch(() => setCopied(false))
                  }}
                >
                  <Copy size={15} /> {copied ? 'Copied' : 'Copy message'}
                </button>
                <button
                  type="button"
                  className="text-btn"
                  onClick={() => {
                    setSubmitted(null)
                    setData(initial)
                    setErrors({})
                    setCopied(false)
                  }}
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="form-grid">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="name">Full name</label>
                    <input
                      id="name"
                      name="name"
                      className="input"
                      type="text"
                      autoComplete="name"
                      value={data.name}
                      onChange={onChange}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    <span className="field-error" id="name-error" role="status">{errors.name || ''}</span>
                  </div>

                  <div className={`field ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="email">Email address</label>
                    <input
                      id="email"
                      name="email"
                      className="input"
                      type="email"
                      autoComplete="email"
                      value={data.email}
                      onChange={onChange}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    <span className="field-error" id="email-error" role="status">{errors.email || ''}</span>
                  </div>

                  <div className="field full">
                    <label htmlFor="organisation">Organisation <span className="optional-label">optional</span></label>
                    <input
                      id="organisation"
                      name="organisation"
                      className="input"
                      type="text"
                      autoComplete="organization"
                      value={data.organisation}
                      onChange={onChange}
                    />
                  </div>

                  <div className="field full">
                    <label htmlFor="interest">What would you like to discuss?</label>
                    <select id="interest" name="interest" className="select" value={data.interest} onChange={onChange}>
                      <option>A tailored subscription</option>
                      <option>More projects or capacity</option>
                      <option>Document processing setup</option>
                      <option>AI analyst integration</option>
                      <option>Something else</option>
                    </select>
                  </div>

                  <div className={`field full ${errors.message ? 'has-error' : ''}`}>
                    <label htmlFor="message">Your message</label>
                    <textarea
                      id="message"
                      name="message"
                      className="textarea"
                      value={data.message}
                      onChange={onChange}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                      placeholder="For example: we are reviewing a 4-unit residential project and want to understand quotation differences before placing an order."
                    />
                    <span className="field-hint" id="message-hint">Do not include bank details or sensitive personal information.</span>
                    <span className="field-error" id="message-error" role="status">{errors.message || ''}</span>
                  </div>
                </div>

                <div className="form-footer">
                  <p className="form-note">
                    {brand.contactEmail
                      ? `Submitting opens your email app with a draft to ${brand.contactEmail}. No account is required.`
                      : 'Submitting prepares a copyable message. Nothing is sent by this website.'}
                  </p>
                  <button type="submit" className="btn btn-primary">
                    Prepare message <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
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
