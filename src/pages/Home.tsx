import { Link } from 'react-router-dom'
import { ArrowRight, FileText, Calculator, Scale, Route, MessageSquareText, ShieldCheck } from 'lucide-react'
import { ProductPreview } from '../components/marketing/ProductPreview'
import './home.css'

export function Home() {
  return (
    <div className="home-page">
      <section className="hero ambient-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="section-label">Construction intelligence</p>
            <h1>Know what your building project actually requires, costs and risks.</h1>
            <p className="hero-lead">Structrar turns BOQs, quotations, invoices and site updates into one evidence-led picture. Review the numbers, find inconsistencies and decide with clearer information.</p>
            <div className="hero-actions">
              <Link to="/workspace" className="btn btn-primary">Start analysing <ArrowRight size={16} className="btn-arrow" /></Link>
              <Link to="/platform" className="btn btn-secondary">See the platform</Link>
            </div>
            <p className="hero-note"><ShieldCheck size={15} /> No account required. Free project workspace available now.</p>
          </div>
          <div className="hero-visual">
            <div className="blueprint-grid" aria-hidden="true"><span /><span /><span /><span /><span /></div>
            <ProductPreview />
          </div>
        </div>
      </section>

      <section className="fragment-section">
        <div className="container fragment-grid">
          <div className="fragment-heading">
            <p className="section-label">The problem</p>
            <h2>Project information is rarely in one place.</h2>
          </div>
          <div className="fragment-flow" aria-label="Scattered construction documents">
            <div><span>01</span><strong>BOQ</strong><small>From a quantity surveyor</small></div>
            <div><span>02</span><strong>Quotes</strong><small>From several suppliers</small></div>
            <div><span>03</span><strong>Receipts</strong><small>Sent by message or photo</small></div>
            <div><span>04</span><strong>Site updates</strong><small>Occasional progress notes</small></div>
          </div>
          <p className="fragment-summary">When these records cannot be compared, it is hard to know whether a quotation is reasonable, how much has been committed, or whether reported progress supports the money spent.</p>
        </div>
      </section>

      <section className="capability-section page-section soft">
        <div className="container">
          <div className="section-header split">
            <div><p className="section-label">Core capabilities</p><h2 className="section-heading">A connected view, built around construction records.</h2></div>
            <p className="section-lead">Each capability answers a practical question. Findings stay linked to the document or calculation behind them.</p>
          </div>
          <div className="capability-ledger">
            <article><span className="cap-num">01</span><FileText size={24} /><h3>Document intelligence</h3><p>Identify BOQs, quotations, invoices and reports. Review extracted values and correct anything uncertain before calculating.</p></article>
            <article><span className="cap-num">02</span><Calculator size={24} /><h3>Cost and budget clarity</h3><p>Keep estimated, quoted, committed and actual costs separate. Recalculate line totals and see variance in naira and percentage terms.</p></article>
            <article><span className="cap-num">03</span><Scale size={24} /><h3>Quotation comparison</h3><p>Compare genuinely equivalent items by specification, unit, quantity and landed cost. See clearly when a comparison is not valid.</p></article>
            <article><span className="cap-num">04</span><Route size={24} /><h3>Procurement monitoring</h3><p>Trace what was required, quoted, ordered, delivered, invoiced and paid. Review mismatches without automatic conclusions.</p></article>
          </div>
        </div>
      </section>

      <section className="workflow-section page-section">
        <div className="container workflow-grid">
          <div className="workflow-copy">
            <p className="section-label">How it works</p>
            <h2 className="section-heading">Start from the documents you already have.</h2>
            <p className="section-lead">The free workspace works without sign-in. Begin with a single BOQ if that is all you have; the analysis reflects only the evidence available.</p>
            <Link to="/workspace" className="btn btn-secondary">Open the workspace <ArrowRight size={15} className="btn-arrow" /></Link>
          </div>
          <ol className="workflow-steps">
            <li><span>01</span><div><h3>Set the project context</h3><p>Add location, building type, stage and budget where known. Unknown fields can stay blank.</p></div></li>
            <li><span>02</span><div><h3>Upload or enter records</h3><p>Bring in a BOQ, quotation or invoice. Structured files can be read in the browser; other files are listed for manual review.</p></div></li>
            <li><span>03</span><div><h3>Review the extraction</h3><p>Confirm uncertain values. Nothing is silently guessed or treated as verified before you review it.</p></div></li>
            <li><span>04</span><div><h3>Inspect findings and export</h3><p>Review calculations, cost positions and evidence-linked flags. Export the data and report before leaving the session.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="analyst-section ambient-cta">
        <div className="container analyst-grid">
          <div>
            <p className="section-label">Evidence-led analyst</p>
            <h2>Ask questions. Get answers tied to your records.</h2>
            <p className="section-lead">Ask how much has been spent, which BOQ lines need review, or how comparable quotations differ. The analyst uses only current project records and says when evidence is insufficient.</p>
          </div>
          <div className="analyst-demo">
            <div className="analyst-demo-head"><MessageSquareText size={18} /><span>Sample question</span></div>
            <p className="analyst-q">“What should I investigate before approving this payment?”</p>
            <div className="analyst-a">
              <p>Three review flags are open: a BOQ line-total mismatch, a possible duplicate receipt, and a progress claim without a measured-work record.</p>
              <div><span>Evidence</span><p>BOQ p.8 row 44 · RCT-0142 · Progress_Report_2026-05-18.pdf</p></div>
              <small>Decision support only. Not professional advice.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="plans-teaser page-section">
        <div className="container plans-teaser-inner">
          <div><p className="section-label">Plans and Subscription</p><h2 className="section-heading">Use the free experience for as long as it is useful.</h2><p className="section-lead">Start analysing without an account. Need more capacity, additional project needs or a tailored arrangement? Talk to our team about a plan shaped around your work.</p></div>
          <div className="plans-teaser-actions"><Link to="/plans" className="btn btn-primary">View Plans and Subscription <ArrowRight size={16} className="btn-arrow" /></Link><Link to="/contact" className="btn btn-secondary">Contact the team</Link></div>
        </div>
      </section>

      <section className="closing-cta ambient-hero">
        <div className="container closing-inner"><div><p className="section-label">Get started</p><h2>Bring the numbers back into focus.</h2><p>Create a project and review your first document today.</p></div><Link to="/workspace" className="btn btn-primary">Start analysing <ArrowRight size={16} className="btn-arrow" /></Link></div>
      </section>
    </div>
  )
}
