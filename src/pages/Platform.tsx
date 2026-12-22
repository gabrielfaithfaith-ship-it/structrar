import { Link } from 'react-router-dom'
import { ArrowRight, FileInput, GitCompare, ListChecks, PieChart, ScanSearch, Download } from 'lucide-react'
import './pages.css'

const pipeline = [
  { icon: FileInput, title: 'Provide records', text: 'Upload a supported structured file or enter BOQ lines, quotations and transactions directly.' },
  { icon: ScanSearch, title: 'Review extraction', text: 'See what was read, what is uncertain and what needs confirmation before any calculation.' },
  { icon: ListChecks, title: 'Check the numbers', text: 'Application code recalculates line totals, budget variance and duplicate-record flags.' },
  { icon: GitCompare, title: 'Compare findings', text: 'Review evidence, specification differences and location context side by side.' },
  { icon: PieChart, title: 'Understand cost', text: 'Keep estimated, quoted, committed and actual costs distinct across the project.' },
  { icon: Download, title: 'Export the record', text: 'Download structured data, BOQ CSV and findings. Print the report as a PDF.' },
]

export function Platform() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">The platform</p>
          <h1 className="page-title">From scattered documents to an inspectable project picture.</h1>
          <p className="section-lead">Structrar is a focused analysis workspace for residential building projects. It does not replace a quantity surveyor or promise certainty; it makes the evidence easier to review and the calculations easier to explain.</p>
          <div className="page-hero-actions"><Link to="/workspace" className="btn btn-primary">Start analysing <ArrowRight size={16} className="btn-arrow" /></Link><Link to="/contact" className="btn btn-secondary">Contact the team</Link></div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header split"><div><p className="section-label">The evidence pipeline</p><h2 className="section-heading">Every value has a path back to its source.</h2></div><p className="section-lead">The workspace separates document reading, human review and deterministic calculation so an extracted figure never becomes a fact without confirmation.</p></div>
          <div className="pipeline-grid">
            {pipeline.map(({ icon: Icon, title, text }, i) => <article key={title} className="pipeline-step"><span className="pipeline-num">{String(i + 1).padStart(2, '0')}</span><Icon size={22} /><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="page-section soft">
        <div className="container">
          <div className="section-header split"><div><p className="section-label">What you can inspect</p><h2 className="section-heading">Built around the questions owners and professionals actually ask.</h2></div><p className="section-lead">A BOQ-only project still produces a useful BOQ review. Supplier comparison, expenditure and progress views become available as records are added.</p></div>
          <div className="inspect-table">
            <div className="inspect-row head"><span>Question</span><span>What Structrar shows</span><span>Limit</span></div>
            <div className="inspect-row"><strong>Are the BOQ totals correct?</strong><span>Original amount, recalculated amount and difference for each line.</span><span>Only where quantity and rate are available.</span></div>
            <div className="inspect-row"><strong>Which supplier offer is lowest?</strong><span>Landed totals for genuinely comparable items, with location and delivery shown.</span><span>No comparison when specification or unit differs.</span></div>
            <div className="inspect-row"><strong>How much have I spent?</strong><span>Actual recorded spend, committed cost and remaining budget calculated separately.</span><span>Payment status depends on supplied evidence.</span></div>
            <div className="inspect-row"><strong>Are purchases consistent with the BOQ?</strong><span>Review flags for quantity mismatch, duplicate receipts and unlinked purchases.</span><span>Flags require human verification.</span></div>
            <div className="inspect-row"><strong>Does progress justify the claim?</strong><span>Reported completion, claimed amount and attached evidence in one view.</span><span>No schedule baseline means no delay conclusion.</span></div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container platform-split">
          <div><p className="section-label">Analysis boundary</p><h2 className="section-heading">Arithmetic belongs in code. Interpretation stays explainable.</h2><p className="section-lead">The current browser build includes deterministic calculations and a local analyst that answers only from records in the workspace. A server-side Gemini endpoint can be configured later without changing the workspace model.</p></div>
          <div className="boundary-list"><div><strong>Application code</strong><span>Totals, percentages, duplicate checks and budget calculations.</span></div><div><strong>Human review</strong><span>Confirm extracted values, resolve findings and approve project decisions.</span></div><div><strong>Configured AI service</strong><span>Document interpretation and grounded explanations, with no key exposed in client code.</span></div><div><strong>Not provided</strong><span>Fabricated live market prices, supplier inventories, professional certification or fraud verdicts.</span></div></div>
        </div>
      </section>

      <section className="cta-band ambient-cta"><div className="container cta-inner"><div><p className="section-label">Next step</p><h2>Analyse a project with the records you have.</h2><p>No sign-in. No invented sample project. Start with your own document or open the clearly labelled illustrative case.</p></div><Link to="/workspace" className="btn btn-on-dark">Start analysing <ArrowRight size={16} className="btn-arrow" /></Link></div></section>
    </div>
  )
}
