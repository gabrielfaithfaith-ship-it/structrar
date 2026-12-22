import { Link } from 'react-router-dom'
import { ArrowRight, Home, HardHat, Ruler, Building } from 'lucide-react'
import './pages.css'

const roles = [
  { icon: Home, title: 'Property owners', text: 'Understand what a BOQ says, where money is going and which findings deserve attention before a payment or order is approved.', points: ['Plain-language explanations', 'Budget and expenditure separation', 'Evidence-linked review flags'] },
  { icon: HardHat, title: 'Building contractors', text: 'Organise estimates, supplier quotations and purchase records so cost pressure and procurement mismatches surface earlier.', points: ['Cost category visibility', 'Quotation comparison', 'Purchases linked to requirements'] },
  { icon: Ruler, title: 'Quantity surveyors', text: 'Review quantities, rates, line totals and changes while keeping the original BOQ intact and the calculation trail visible.', points: ['Arithmetic checks', 'Source-page references', 'Confidence and missing-value flags'] },
  { icon: Building, title: 'Developers and consultants', text: 'Apply a consistent review method across residential projects and identify where more information is needed before decisions.', points: ['Structured project records', 'Exportable findings', 'Location-aware comparison context'] },
]

export function Solutions() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero-inner"><p className="section-label">Solutions</p><h1 className="page-title">One review method, shaped around different responsibilities.</h1><p className="section-lead">Structrar begins with Nigerian residential construction and naira-based records. The project model keeps state, city, units and currency explicit so other markets can be supported later.</p></div>
      </section>
      <section className="page-section"><div className="container"><div className="section-header split"><div><p className="section-label">Who it serves</p><h2 className="section-heading">Useful without assuming everyone is a construction specialist.</h2></div><p className="section-lead">Technical detail remains available, but explanations start in language a property owner can understand.</p></div>
        <div className="role-list">{roles.map(({ icon: Icon, title, text, points }) => <article className="role-row" key={title}><div className="role-icon"><Icon size={24} /></div><div className="role-main"><h3>{title}</h3><p>{text}</p></div><ul>{points.map((p) => <li key={p}><span aria-hidden="true" />{p}</li>)}</ul></article>)}</div>
      </div></section>
      <section className="page-section soft"><div className="container local-grid"><div><p className="section-label">Nigeria first</p><h2 className="section-heading">Local context, without hard-coding one city.</h2></div><div className="local-points"><div><strong>Naira by default</strong><p>Amounts format in ₦ with tabular numerals and explicit units.</p></div><div><strong>State and city fields</strong><p>Project location is recorded so quotations from another city are not treated as automatically comparable.</p></div><div><strong>Document conventions</strong><p>BOQs, quotations, invoices and receipts are modelled as distinct record types.</p></div><div><strong>Open architecture</strong><p>Location, currency, units and services stay configurable for future markets.</p></div></div></div></section>
      <section className="cta-band ambient-cta"><div className="container cta-inner"><div><p className="section-label">Try the workflow</p><h2>Bring one document. See what can be understood.</h2><p>The free workspace is useful with a single BOQ, quotation or invoice.</p></div><Link to="/workspace" className="btn btn-on-dark">Start analysing <ArrowRight size={16} className="btn-arrow" /></Link></div></section>
    </div>
  )
}
