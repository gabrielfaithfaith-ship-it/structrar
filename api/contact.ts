import { createTransport } from 'nodemailer'

type RequestLike = { method?: string; body?: unknown }
type ResponseLike = {
  statusCode: number
  setHeader(name: string, value: string): void
  end(body?: string): void
}

type ContactInput = {
  name: string
  email: string
  organisation: string
  subject: string
  message: string
}

const SUPPORT_EMAIL = 'support@structrar.com'

class ContactError extends Error {
  readonly status: number
  readonly code: string
  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'ContactError'
    this.status = status
    this.code = code
  }
}

function send(res: ResponseLike, status: number, body: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseBody(req: RequestLike): unknown {
  const body = req.body
  if (body == null) return {}
  if (typeof body === 'string') {
    try { return JSON.parse(body.replace(/^\uFEFF/, '')) as unknown } catch { throw new ContactError(400, 'BODY_INVALID', 'The request body is not valid JSON.') }
  }
  if (body instanceof Uint8Array) {
    try { return JSON.parse(Buffer.from(body).toString('utf8').replace(/^\uFEFF/, '')) as unknown } catch { throw new ContactError(400, 'BODY_INVALID', 'The request body is not valid JSON.') }
  }
  if (isRecord(body) || Array.isArray(body)) return body
  throw new ContactError(400, 'BODY_INVALID', 'The request body is not valid JSON.')
}

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function validate(body: unknown): ContactInput {
  if (!isRecord(body)) throw new ContactError(400, 'BODY_INVALID', 'The request body must be an object.')
  const name = clean(body.name, 120)
  const email = clean(body.email, 254).toLowerCase()
  const organisation = clean(body.organisation, 160)
  const subject = clean(body.subject, 160)
  const message = clean(body.message, 5000)
  const errors: string[] = []
  if (!name) errors.push('Name is required.')
  if (!email) errors.push('Email address is required.')
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('A valid email address is required.')
  if (!subject) errors.push('Subject is required.')
  if (!message) errors.push('Message is required.')
  if (message && message.length < 10) errors.push('Please provide a little more detail in your message.')
  if (errors.length) throw new ContactError(400, 'VALIDATION_FAILED', errors[0])
  return { name, email, organisation, subject, message }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[character] ?? character))
}

export default async function handler(req: RequestLike, res: ResponseLike) {
  try {
    if (req.method === 'OPTIONS') {
      res.statusCode = 204
      res.setHeader('Allow', 'POST, OPTIONS')
      res.setHeader('Cache-Control', 'no-store')
      res.end()
      return
    }
    if (req.method !== 'POST') throw new ContactError(405, 'METHOD_NOT_ALLOWED', 'Method not allowed. Use POST.')

    const input = validate(parseBody(req))

    const smtpUser = process.env.SMTP_USER?.trim()
    const smtpPassword = process.env.SMTP_PASSWORD?.trim()
    const to = (process.env.CONTACT_TO_EMAIL?.trim() || SUPPORT_EMAIL)
    const from = (process.env.EMAIL_FROM?.trim() || `Structrar <${SUPPORT_EMAIL}>`)
    const host = (process.env.SMTP_HOST?.trim() || 'smtp.zoho.com')
    const port = Number(process.env.SMTP_PORT || 465)
    const secure = process.env.SMTP_SECURE !== 'false'

    if (!smtpUser || !smtpPassword || !Number.isFinite(port)) {
      throw new ContactError(503, 'CONTACT_IN_PROGRESS', `Contact delivery is in progress and online form submissions are not live yet. Please email ${SUPPORT_EMAIL} directly.`)
    }

    const lines = [
      ['Name', input.name],
      ['Email', input.email],
      ['Organisation', input.organisation || 'Not provided'],
      ['Subject', input.subject],
    ] as const

    const text = ['New Structrar contact enquiry', '', ...lines.map(([label, value]) => `${label}: ${value}`), '', 'Message:', input.message].join('\n')
    const html = [
      '<h2>New Structrar contact enquiry</h2>',
      '<ul>',
      ...lines.map(([label, value]) => `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`),
      '</ul>',
      '<p><strong>Message:</strong></p>',
      `<p>${escapeHtml(input.message).replace(/\n/g, '<br>')}</p>`,
    ].join('')

    const transporter = createTransport({
      host,
      port,
      secure,
      auth: { user: smtpUser, pass: smtpPassword },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    })

    await transporter.sendMail({
      from,
      to: [to],
      replyTo: input.email,
      subject: `Structrar enquiry — ${input.subject}`,
      text,
      html,
    })

    send(res, 200, { ok: true })
  } catch (error) {
    if (error instanceof ContactError) {
      send(res, error.status, { error: error.message, code: error.code })
      return
    }
    console.error('Contact delivery failed.', error instanceof Error ? error.message : 'Unknown error')
    send(res, 502, { error: `Your message could not be delivered. Please try again or email ${SUPPORT_EMAIL} directly.`, code: 'DELIVERY_FAILED' })
  }
}
