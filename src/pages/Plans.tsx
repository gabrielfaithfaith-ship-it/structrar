import { Link } from 'react-router-dom'
import {
  ArrowRight, Calculator, Download, FileText, Layers3,
  MessageSquareText, Scale, Server, Users,
} from 'lucide-react'
import './pages.css'

const freeItems = [
  { icon: Layers3, title: 'One project workspace', text: 'Set context for a residential building and work without signing in.' },
  { icon: FileText, title: 'Document intake', text: 'Add CSV, TSV, TXT or JSON records in the browser; list other formats for manual review.' },
  { icon: Calculator, title: 'BOQ and cost checks', text: 'Recalculate line totals, compare budget with estimate, and keep actual spend separate.' },
  { icon: Scale, title: 'Quotation grouping', text: 'Compare only items with matching specification, unit and quantity.' },
  { icon: MessageSquareText, title: 'Evidence-led analyst', text: 'Ask about the records in the workspace and see the evidence behind each answer.' },
  { icon: Download, title: 'Exports', text: 'Download project data, BOQ lines and findings, or print the report as a PDF.' },
]

const discussionPoints = [
  { icon: Users, title: 'Team and project capacity', text: 'How many concurrent projects and reviewers your workflow needs.' },
  { icon: FileText, title: 'Document extraction', text: 'Whether PDF, spreadsheet or image extraction should run through a configured service.' },
  { icon: Server, title: 'AI integration', text: 'Whether a server-side Gemini endpoint should answer questions over your records.' },
  { icon: Layers3, title: 'Project scope', text: 'Which residential building types and record formats matter most to you.' },
]

export function Plans() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Plans and Subscription</p>
          <h1 className="page-title">Start free. Shape paid access around the work, not a price list.</h1>
          <p className="section-lead">
            The workspace is open without an account. Tailored access is arranged by conversation because project size, document volume and team needs differ too much for an honest one-size-fits-all price.
          </p>
          <div className="page-hero-actions">
            <Link to="/workspace" className="btn btn-primary">Start analysing <ArrowRight size={16} className="btn-arrow" /></Link>
            <Link to="/contact" className="btn btn-secondary">Contact the team</Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header split">
            <div>
              <p className="section-label">Free workspace</p>
              <h2 className="section-heading">Useful from the first document.</h2>
            </div>
            <p className="section-lead">No sign-in, no card, no trial countdown. You can open a project, review records and export your work while it is still in the browser session.</p>
          </div>
          <div className="free-grid">
            {freeItems.map(({ icon: Icon, title, text }) => (
              <article className="free-item" key={title}>
                <Icon size={21} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="fine-print">Workspace records are held in browser session storage for the current tab. Export before closing the tab; this build does not provide permanent project storage.</p>
        </div>
      </section>

      <section className="page-section soft">
        <div className="container tailored-grid">
          <div>
            <p className="section-label">Tailored arrangement</p>
            <h2 className="section-heading">Tell us the shape of your work.</h2>
            <p className="section-lead">We discuss what you need, confirm what the current build can support, and outline an arrangement around that scope. No package prices, fake tiers or online checkout appear on this site.</p>
            <Link to="/contact" className="btn btn-primary tailored-cta">Contact the team <ArrowRight size={16} className="btn-arrow" /></Link>
          </div>
          <div className="discussion-card">
            <p className="meta-label">Discussion points</p>
            <ul>
              {discussionPoints.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon size={18} aria-hidden="true" />
                  <div><strong>{title}</strong><span>{text}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">At a glance</p>
            <h2 className="section-heading">What is available now, and what is arranged by conversation.</h2>
          </div>
          <div className="data-table-wrap plan-table-wrap">
            <table className="plan-table">
              <thead>
                <tr><th scope="col">Area</th><th scope="col">Free workspace</th><th scope="col">Tailored discussion</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Access</th><td>Open, no account</td><td>Team and project capacity</td></tr>
                <tr><th scope="row">Document sources</th><td>CSV, TSV, TXT, JSON in browser</td><td>PDF, spreadsheet and image extraction via a configured service</td></tr>
                <tr><th scope="row">Analysis</th><td>Deterministic BOQ, quotation and spend checks</td><td>Additional record types and review workflows</td></tr>
                <tr><th scope="row">AI analyst</th><td>Local analyst over current workspace records</td><td>Server-side Gemini endpoint, configured without exposing a key</td></tr>
                <tr><th scope="row">Reports</th><td>JSON, CSV and browser print</td><td>Export and retention needs discussed with the team</td></tr>
                <tr><th scope="row">Commercial terms</th><td>No payment required</td><td>Agreed directly; no published prices or checkout here</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="page-section soft">
        <div className="container faq-grid">
          <div>
            <p className="section-label">Questions we expect</p>
            <h2 className="section-heading">Clear answers before you commit time.</h2>
          </div>
          <div className="faq-list">
            <article><h3>Do I need to register?</h3><p>No. The workspace is free to open and use without an account, sign-in or email address.</p></article>
            <article><h3>Where are prices listed?</h3><p>They are not. Tailored access depends on the work involved, so it is discussed through the contact page instead of invented here.</p></article>
            <article><h3>What happens to my records?</h3><p>In this build, project records stay in the current browser session. Optional server-side services are only used if a deployment configures them.</p></article>
            <article><h3>Can I keep my work?</h3><p>Yes. Use the report tab to export structured data and findings before you close the tab.</p></article>
          </div>
        </div>
      </section>

      <section className="cta-band ambient-cta">
        <div className="container cta-inner">
          <div>
            <p className="section-label">Two ways forward</p>
            <h2>Analyse now, or talk about a tailored setup.</h2>
            <p>Both start without a payment page. Choose the one that matches how you work.</p>
          </div>
          <div className="cta-actions">
            <Link to="/workspace" className="btn btn-on-dark">Open workspace</Link>
            <Link to="/contact" className="btn btn-outline-dark">Contact the team</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
