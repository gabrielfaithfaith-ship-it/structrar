import { Link } from 'react-router-dom'
import { CircleCheck, FileSearch, Layers3, LockKeyhole, Scale, Server } from 'lucide-react'
import './pages.css'

const principles = [
  { icon: FileSearch, title: 'Evidence before confidence', text: 'A number is shown with its source. Low-confidence extractions and missing values stay visible instead of being quietly filled in.' },
  { icon: Scale, title: 'Separate facts from judgement', text: 'Application code performs arithmetic. People decide what a finding means and what action to take.' },
  { icon: Layers3, title: 'Nigeria first, not Lagos only', text: 'Naira amounts, city and state fields, and distinct construction record types reflect Nigerian projects without hard-coding one market.' },
  { icon: LockKeyhole, title: 'No gatekeeping', text: 'The free workspace does not ask for an account. A useful first answer should not depend on a sign-in form.' },
]

const architecture = [
  { icon: Layers3, title: 'Typed project model', text: 'Projects, BOQ lines, quotations, transactions and findings share one explicit structure.' },
  { icon: Server, title: 'Document boundary', text: 'Browser reading is used where safe; unsupported formats are listed rather than guessed.' },
  { icon: CircleCheck, title: 'Deterministic core', text: 'Totals, duplicates and budget figures are calculated in application code and explained in the interface.' },
  { icon: FileSearch, title: 'AI boundary', text: 'A server-side Gemini endpoint can be added later; the client never reads an API key.' },
]

export function About() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">About Structrar</p>
          <h1 className="page-title">Construction decisions deserve a clearer record.</h1>
          <p className="section-lead">
            Structrar is an evidence-led analysis workspace for residential building projects. It brings BOQs, quotations, invoices and site updates into one reviewable picture, then shows exactly which records support each answer.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header split">
            <div>
              <p className="section-label">Why it exists</p>
              <h2 className="section-heading">The problem is rarely a missing spreadsheet. It is the gap between documents.</h2>
            </div>
            <p className="section-lead">A BOQ, three supplier quotes, a receipt photographed on a phone and a progress note can all be “available” while still being impossible to compare. Structrar makes those gaps visible and keeps the numbers explainable.</p>
          </div>
          <div className="about-narrative">
            <p>
              We begin with residential construction in Nigeria because the documents, units and currency are concrete. The product model keeps state, city, quantity, unit and source reference explicit, so the approach can extend to other places without pretending every market is the same.
            </p>
            <p>
              The workspace is deliberately free to open. Someone reviewing one BOQ should be able to see a useful answer without creating an account or waiting for a sales conversation. Tailored arrangements are discussed separately, through the contact page, once the need is clearer.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section soft">
        <div className="container">
          <div className="section-header split">
            <div><p className="section-label">Working principles</p><h2 className="section-heading">Four rules that shape the product.</h2></div>
            <p className="section-lead">These are constraints on the interface, not marketing language. They decide what appears on screen and what is withheld.</p>
          </div>
          <div className="principle-grid">
            {principles.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon size={22} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container boundary-grid">
          <div>
            <p className="section-label">Where the line sits</p>
            <h2 className="section-heading">Decision support, not a professional verdict.</h2>
            <p className="section-lead">Structrar highlights inconsistencies and organises evidence. It does not certify construction quality, verify a supplier, produce a professional bill of quantities or declare fraud.</p>
          </div>
          <div className="boundary-columns">
            <div>
              <p className="meta-label">It does</p>
              <ul className="check-list">
                <li><CircleCheck size={16} className="check-icon" />Recalculate BOQ line totals and show the difference</li>
                <li><CircleCheck size={16} className="check-icon" />Group comparable supplier quotations</li>
                <li><CircleCheck size={16} className="check-icon" />Separate estimated, quoted, committed and actual cost</li>
                <li><CircleCheck size={16} className="check-icon" />Show the evidence behind analyst answers</li>
              </ul>
            </div>
            <div>
              <p className="meta-label">It does not</p>
              <ul className="plain-list">
                <li>Invent market prices or supplier data</li>
                <li>Replace a quantity surveyor, engineer or lawyer</li>
                <li>Claim a payment is fraud without evidence and review</li>
                <li>Store work permanently in this browser-only build</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section soft">
        <div className="container">
          <div className="section-header split">
            <div><p className="section-label">Architecture</p><h2 className="section-heading">Built so the next layer can be added without rewriting the workspace.</h2></div>
            <p className="section-lead">The current release is intentionally browser-first. The boundaries below make future backend and AI integration a configuration change rather than a new product.</p>
          </div>
          <div className="architecture-grid">
            {architecture.map(({ icon: Icon, title, text }) => (
              <article key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band ambient-cta">
        <div className="container cta-inner">
          <div>
            <p className="section-label">See it in use</p>
            <h2>Open a project and review the evidence trail.</h2>
            <p>No account is needed. You can export your work before leaving the session.</p>
          </div>
          <div className="cta-actions">
            <Link to="/workspace" className="btn btn-on-dark">Start analysing</Link>
            <Link to="/platform" className="btn btn-outline-dark">See the platform</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
