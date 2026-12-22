import { AlertTriangle, CheckCircle2, FileSpreadsheet, Search } from 'lucide-react'
import { formatNaira } from '../../data/construction'

const lines = [
  { section: 'Substructure', item: 'Concrete blinding (1:4:8)', qty: '18 m³', rate: '₦62,000', amount: '₦1,116,000', state: 'ok' },
  { section: 'Substructure', item: 'Reinforced strip foundation', qty: '24 m³', rate: '₦185,000', amount: '₦4,440,000', state: 'review' },
  { section: 'Services', item: 'Plumbing + sanitary fittings', qty: '1 lot', rate: '₦2,950,000', amount: '₦2,700,000', state: 'flag' },
]

export function ProductPreview() {
  return (
    <div className="product-preview" aria-label="Illustrative BOQ review workspace">
      <div className="preview-chrome">
        <div className="preview-tabs"><span>Overview</span><span className="is-active">BOQ review</span><span>Quotations</span><span>Findings</span></div>
        <div className="preview-search"><Search size={13} /><span>Lekki bungalow / BOQ v2</span></div>
      </div>
      <div className="preview-body">
        <div className="preview-side">
          <p className="preview-eyebrow">Project context</p>
          <p className="preview-project">3-bedroom bungalow</p>
          <p className="preview-meta">Lagos, Nigeria · Construction</p>
          <div className="preview-divider" />
          <p className="preview-eyebrow">Documents</p>
          <ul>
            <li><FileSpreadsheet size={13} /> BOQ_3BR.pdf <span>12 rows</span></li>
            <li><FileSpreadsheet size={13} /> Quotes_Lagos.pdf <span>5 rows</span></li>
            <li><FileSpreadsheet size={13} /> INV-2041.pdf <span>1 row</span></li>
          </ul>
          <div className="preview-divider" />
          <div className="preview-confidence"><CheckCircle2 size={13} /> 9 lines confirmed</div>
          <div className="preview-confidence warn"><AlertTriangle size={13} /> 3 need review</div>
        </div>
        <div className="preview-main">
          <div className="preview-main-head"><div><p className="preview-eyebrow">Bill of quantities</p><p className="preview-title">Extracted line items</p></div><span className="preview-badge">Illustrative extraction</span></div>
          <div className="preview-table">
            <div className="preview-row head"><span>Section / item</span><span>Qty</span><span>Rate</span><span>Amount</span><span>Check</span></div>
            {lines.map((line) => <div className={`preview-row ${line.state}`} key={line.item}>
              <span><strong>{line.item}</strong><small>{line.section}</small></span><span>{line.qty}</span><span>{line.rate}</span><span>{line.amount}</span>
              <span>{line.state === 'ok' ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}</span>
            </div>)}
          </div>
          <div className="preview-finding"><AlertTriangle size={15} /><div><strong>Line total mismatch · ₦250,000</strong><span>Plumbing line: stated amount does not match quantity × rate. Recalculated in application code.</span></div></div>
          <div className="preview-foot"><span>Working estimate</span><strong>{formatNaira(37791000)}</strong><span>Budget {formatNaira(65000000)}</span></div>
        </div>
      </div>
    </div>
  )
}
