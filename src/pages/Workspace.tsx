import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle, ArrowRight, Building2, CheckCircle2, CircleDollarSign, ClipboardList,
  Download, FileSpreadsheet, FileText, FolderOpen, Layers3, Loader2, MessageSquareText,
  Plus, RotateCcw, Send, ShieldCheck, Trash2, UploadCloud, X,
} from 'lucide-react'
import {
  formatNaira, type BOQItem, type Finding, type Project,
  type QuoteItem, type Transaction,
} from '../data/construction'
import {
  answerQuestion, boqTotal, buildFindings, committedCost, costByCategory,
  duplicateTransactions, quoteGroups, spentActual, type Answer,
} from '../lib/analysis'
import {
  clearWorkspace, emptyWorkspace, illustrativeWorkspace, loadWorkspace, saveWorkspace,
  type WorkspaceState,
} from '../lib/workspace'
import { importFile, parseNumber, type ImportedDocument } from '../services/documents'
import { askAnalyst, isRemoteAnalystConfigured } from '../services/ai'
import './workspace.css'

type Tab = 'overview' | 'documents' | 'boq' | 'quotes' | 'spend' | 'findings' | 'analyst' | 'report'

const tabs: Array<{ id: Tab; label: string; icon: typeof Layers3 }> = [
  { id: 'overview', label: 'Overview', icon: Layers3 },
  { id: 'documents', label: 'Documents', icon: FolderOpen },
  { id: 'boq', label: 'BOQ & estimate', icon: ClipboardList },
  { id: 'quotes', label: 'Quotations', icon: FileSpreadsheet },
  { id: 'spend', label: 'Expenditure', icon: CircleDollarSign },
  { id: 'findings', label: 'Findings', icon: AlertTriangle },
  { id: 'analyst', label: 'AI analyst', icon: MessageSquareText },
  { id: 'report', label: 'Report', icon: FileText },
]

export function Workspace() {
  const [state, setState] = useState<WorkspaceState>(() => loadWorkspace())
  const [tab, setTab] = useState<Tab>('overview')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => saveWorkspace(state), [state])

  const findings = useMemo(
    () => buildFindings(state.boq, state.transactions, state.findings),
    [state.boq, state.transactions, state.findings],
  )
  const estimate = useMemo(() => boqTotal(state.boq), [state.boq])
  const actual = useMemo(() => spentActual(state.transactions), [state.transactions])
  const committed = useMemo(() => committedCost(state.transactions), [state.transactions])

  function update(partial: Partial<WorkspaceState>) {
    setState((s) => ({ ...s, ...partial }))
  }

  function startIllustrative() {
    update(illustrativeWorkspace())
    setNotice('Illustrative case loaded. All figures are explicitly labelled as example data, not a real project.')
    setTab('overview')
  }

  function reset() {
    clearWorkspace()
    setState({ ...emptyWorkspace, boq: [], quotes: [], transactions: [], findings: [], progress: [], documents: [] })
    setNotice('Workspace cleared. Project data is held only in this browser tab for this session.')
    setTab('overview')
  }

  async function onFiles(files: FileList | null) {
    if (!files?.length) return
    setBusy(true)
    try {
      const imported = await Promise.all(Array.from(files).map(importFile))
      update({ documents: [...state.documents, ...imported] })
      setNotice(`${imported.length} file(s) added. Review the extraction status before using any value in a calculation.`)
      setTab('documents')
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  if (!state.project) {
    return <ProjectSetup notice={notice} onDismissNotice={() => setNotice('')} onCreate={(project) => { update({ project }); setNotice('Project created. Add documents or enter records next.') }} onIllustrative={startIllustrative} />
  }

  return (
    <div className="workspace-page">
      <div className="workspace-topline">
        <div className="container-wide workspace-topline-inner">
          <div>
            <p className="meta-label">Project workspace</p>
            <p className="workspace-data-note">Records stay in this browser tab for the current session. Export before closing.</p>
          </div>
          <div className="workspace-topline-actions">
            <button className="btn btn-secondary btn-sm" onClick={reset}><RotateCcw size={14} /> Clear workspace</button>
            <button className="btn btn-primary btn-sm" onClick={() => setTab('report')}>Export report <ArrowRight size={14} className="btn-arrow" /></button>
          </div>
        </div>
      </div>

      <div className="container-wide workspace-shell">
        <aside className="workspace-rail" aria-label="Workspace sections">
          <div className="rail-project">
            <span className="rail-icon"><Building2 size={18} /></span>
            <div>
              <p className="rail-label">Current project</p>
              <p className="rail-project-name">{state.project.name}</p>
              <p className="rail-project-meta">{state.project.location} Â· {state.project.stage}</p>
            </div>
          </div>
          <nav className="rail-nav">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button key={id} className={`rail-link ${tab === id ? 'is-active' : ''}`} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined}>
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
                {id === 'findings' && findings.filter((f) => f.status !== 'Resolved').length > 0 && <span className="rail-count">{findings.filter((f) => f.status !== 'Resolved').length}</span>}
              </button>
            ))}
          </nav>
          <div className="rail-bottom">
            <p className="rail-bottom-title">Evidence first</p>
            <p>Estimates, quotations and expenditure remain separate. Missing values are never invented.</p>
          </div>
        </aside>

        <section className="workspace-content" aria-live="polite">
          {notice && <div className="workspace-notice" role="status"><CheckCircle2 size={16} /> <span>{notice}</span> <button onClick={() => setNotice('')} aria-label="Dismiss notice"><X size={15} /></button></div>}

          {tab === 'overview' && <Overview state={state} estimate={estimate} actual={actual} committed={committed} findings={findings} onOpen={setTab} />}
          {tab === 'documents' && <Documents state={state} busy={busy} fileRef={fileRef} onFiles={onFiles} onUpdate={update} />}
          {tab === 'boq' && <BOQPanel items={state.boq} onChange={(boq) => update({ boq })} project={state.project} />}
          {tab === 'quotes' && <QuotesPanel quotes={state.quotes} onChange={(quotes) => update({ quotes })} />}
          {tab === 'spend' && <SpendPanel transactions={state.transactions} onChange={(transactions) => update({ transactions })} budget={state.project.budget} estimate={estimate} />}
          {tab === 'findings' && <FindingsPanel findings={findings} onChange={(all) => update({ findings: all })} base={state.findings} />}
          {tab === 'analyst' && <AnalystPanel state={state} findings={findings} />}
          {tab === 'report' && <ReportPanel state={state} findings={findings} estimate={estimate} actual={actual} committed={committed} />}
        </section>
      </div>
    </div>
  )
}

function ProjectSetup({ onCreate, onIllustrative, notice, onDismissNotice }: { onCreate: (p: Project) => void; onIllustrative: () => void; notice: string; onDismissNotice: () => void }) {
  const [form, setForm] = useState({ name: '', location: '', state: '', buildingType: 'Bungalow', stage: 'Planning', budget: '' })
  const [error, setError] = useState('')
  return (
    <div className="setup-page ambient-hero">
      <div className="container setup-grid">
        <div className="setup-copy">
          <p className="section-label">Project workspace</p>
          <h1>Start with what you already know.</h1>
          <p className="section-lead">Create a project with the details available to you. Unknown fields can stay blank. Your records are analysed only from the evidence you provide.</p>
          <div className="setup-principles">
            <div><ShieldCheck size={18} /><span>Start a review directly in the workspace.</span></div>
            <div><FileText size={18} /><span>Upload documents or enter records manually.</span></div>
            <div><AlertTriangle size={18} /><span>Uncertain values are flagged, never guessed.</span></div>
          </div>
        </div>
        <form className="setup-form" onSubmit={(e) => {
          e.preventDefault()
          if (!form.name.trim() || !form.location.trim()) { setError('Add a project name and location to continue.'); return }
          onCreate({
            name: form.name.trim(),
            location: form.location.trim(),
            state: form.state.trim(),
            buildingType: form.buildingType,
            stage: form.stage,
            budget: parseNumber(form.budget) ?? 0,
          })
        }} noValidate>
          {notice && <div className="workspace-notice" role="status"><CheckCircle2 size={16} /><span>{notice}</span><button type="button" onClick={onDismissNotice} aria-label="Dismiss notice"><X size={15} /></button></div>}
          <div className="setup-form-head">
            <div><p className="meta-label">New project</p><h2>Project context</h2></div>
            <Building2 size={22} />
          </div>
          <div className="setup-fields">
            <Field label="Project name" required>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. 3-bedroom bungalow â€” Okafor residence" />
            </Field>
            <Field label="City or town" required>
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Enugu, Enugu State" />
            </Field>
            <Field label="State" hint="Optional">
              <input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="e.g. Lagos" />
            </Field>
            <Field label="Building type">
              <select value={form.buildingType} onChange={(e) => setForm({ ...form, buildingType: e.target.value })}>
                <option>Bungalow</option><option>Duplex</option><option>Apartment building</option><option>Other residential</option>
              </select>
            </Field>
            <Field label="Project stage">
              <select value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
                <option>Planning</option><option>Costing</option><option>Procurement</option><option>Construction</option>
              </select>
            </Field>
            <Field label="Budget (â‚¦)" hint="Leave blank if none set">
              <input inputMode="numeric" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="e.g. 65000000" />
            </Field>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-primary setup-submit" type="submit">Create project <ArrowRight size={16} className="btn-arrow" /></button>
          <button className="setup-demo" type="button" onClick={onIllustrative}>Open the clearly labelled illustrative case instead</button>
          <p className="setup-storage">Project data is held in browser session storage only. It is not permanently saved or uploaded by this build.</p>
        </form>
      </div>
    </div>
  )
}

function Field({ label, hint, required, children }: { label: string; hint?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="ws-field">
      <span className="ws-field-label">{label}{required && <span aria-hidden="true"> *</span>}</span>
      {children}
      {hint && <span className="ws-field-hint">{hint}</span>}
    </label>
  )
}

function Overview({ state, estimate, actual, committed, findings, onOpen }: {
  state: WorkspaceState; estimate: number; actual: number; committed: number; findings: Finding[]; onOpen: (t: Tab) => void
}) {
  const remaining = (state.project?.budget ?? 0) - actual
  const open = findings.filter((f) => f.status !== 'Resolved')
  const categories = costByCategory(state.boq, state.transactions).slice(0, 5)
  return (
    <div className="panel-stack">
      <header className="content-header">
        <div>
          <p className="meta-label">Project overview</p>
          <h1>{state.project?.name}</h1>
          <p>{state.project?.location}{state.project?.state ? `, ${state.project.state}` : ''} Â· {state.project?.buildingType} Â· {state.project?.stage}</p>
        </div>
        {state.illustrative && <span className="status-pill info">Illustrative case</span>}
      </header>

      <div className="stat-grid">
        <Stat label="Budget" value={formatNaira(state.project?.budget ?? 0)} note="User-supplied" tone="neutral" />
        <Stat label="Working estimate" value={formatNaira(estimate)} note={`${state.boq.length} BOQ lines`} tone="neutral" />
        <Stat label="Actual recorded spend" value={formatNaira(actual)} note={`${state.transactions.length} transactions`} tone="teal" />
        <Stat label="Committed cost" value={formatNaira(committed)} note="Invoices + receipts" tone="neutral" />
      </div>

      <div className="overview-grid">
        <div className="content-card">
          <div className="card-head"><h2>Budget position</h2><button className="text-btn" onClick={() => onOpen('spend')}>View expenditure <ArrowRight size={14} /></button></div>
          <div className="budget-bar" aria-label={`${Math.round((actual / Math.max(1, state.project?.budget ?? 1)) * 100)}% of budget spent`}>
            <span className="budget-bar-fill" style={{ width: `${Math.min(100, (actual / Math.max(1, state.project?.budget ?? 1)) * 100)}%` }} />
          </div>
          <div className="budget-legend">
            <span>Actual spend <strong>{formatNaira(actual)}</strong></span>
            <span>Remaining <strong>{formatNaira(remaining)}</strong></span>
          </div>
          <p className="fine-print">Remaining uses actual recorded spend only. Committed cost is shown separately and is not added into this figure.</p>
        </div>

        <div className="content-card">
          <div className="card-head"><h2>Needs attention</h2><button className="text-btn" onClick={() => onOpen('findings')}>All findings <ArrowRight size={14} /></button></div>
          {open.length ? (
            <ul className="mini-findings">
              {open.slice(0, 3).map((f) => <li key={f.id}><span className={`severity-dot ${f.severity}`} aria-hidden="true" /><div><strong>{f.title}</strong><span>{f.category}</span></div></li>)}
            </ul>
          ) : <EmptyState icon={ShieldCheck} title="No open findings" text="Add documents and records to generate review flags." />}
        </div>

        <div className="content-card">
          <div className="card-head"><h2>Cost by category</h2><button className="text-btn" onClick={() => onOpen('boq')}>Open BOQ <ArrowRight size={14} /></button></div>
          {categories.length ? (
            <div className="category-list">
              {categories.map((c) => {
                const hasEstimate = c.estimated > 0
                const value = hasEstimate ? c.estimated : c.actual
                return (
                  <div className="category-row" key={c.category}>
                    <span>{c.category}</span>
                    <span className="num">{hasEstimate ? 'Est. ' : 'Actual '}{formatNaira(value)}</span>
                  </div>
                )
              })}
            </div>
          ) : <EmptyState icon={Layers3} title="No categories yet" text="Add BOQ lines or expenditure records to see category totals." />}
          <p className="fine-print">Estimates come from BOQ sections; actual amounts come from recorded payments. Different bases are labelled rather than combined.</p>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, note, tone }: { label: string; value: string; note: string; tone: 'neutral' | 'teal' }) {
  return <div className={`stat-card ${tone}`}><p className="stat-label">{label}</p><p className="stat-value num">{value}</p><p className="stat-note">{note}</p></div>
}

function EmptyState({ icon: Icon, title, text }: { icon: typeof FileText; title: string; text: string }) {
  return <div className="empty-state"><Icon size={24} /><strong>{title}</strong><p>{text}</p></div>
}

function Documents({ state, busy, fileRef, onFiles, onUpdate }: {
  state: WorkspaceState
  busy: boolean
  fileRef: React.RefObject<HTMLInputElement | null>
  onFiles: (files: FileList | null) => void
  onUpdate: (partial: Partial<WorkspaceState>) => void
}) {
  return (
    <div className="panel-stack">
      <header className="content-header">
        <div><p className="meta-label">Documents</p><h1>Upload and review</h1><p>Files are classified from filenames and read for structured rows where the browser can do so safely.</p></div>
        <button className="btn btn-primary" onClick={() => fileRef.current?.click()} disabled={busy}>{busy ? <Loader2 size={16} className="spin" /> : <UploadCloud size={16} />} Add documents</button>
        <input ref={fileRef} type="file" multiple accept=".csv,.tsv,.txt,.json,.pdf,.docx,.xlsx,.jpg,.png" onChange={(e) => onFiles(e.target.files)} className="sr-only" aria-label="Upload project documents" />
      </header>

      <div className="upload-callout">
        <UploadCloud size={22} />
        <div><strong>Supported in this browser build: CSV, TSV, TXT and JSON.</strong><p>PDF, DOCX, XLSX and image extraction need a configured server-side document service. Those files remain listed for manual review; no values are invented for them.</p></div>
      </div>

      {state.documents.length ? (
        <div className="document-list">
          {state.documents.map((doc) => <DocumentRow key={doc.id} doc={doc} onRemove={() => onUpdate({ documents: state.documents.filter((d) => d.id !== doc.id) })} />)}
        </div>
      ) : (
        <div className="content-card"><EmptyState icon={FolderOpen} title="No documents yet" text="Add a BOQ, quotation, invoice or receipt to begin. You can also enter records manually in the other sections." /></div>
      )}
    </div>
  )
}

function DocumentRow({ doc, onRemove }: { doc: ImportedDocument; onRemove: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="document-row">
      <div className="document-main">
        <span className="doc-icon"><FileText size={18} /></span>
        <div>
          <p className="doc-name">{doc.name}</p>
          <p className="doc-meta">{doc.type} Â· {(doc.size / 1024).toFixed(0)} KB Â· {new Date(doc.addedAt).toLocaleDateString('en-GB')}</p>
        </div>
      </div>
      <div className="document-status">
        <span className={`status-pill ${doc.status === 'review' ? 'good' : doc.status === 'unsupported' ? 'warn' : 'bad'}`}>
          <span className="dot" />{doc.status === 'review' ? 'Review extracted data' : doc.status === 'unsupported' ? 'Manual review' : 'Error'}
        </span>
        <button className="text-btn" onClick={() => setOpen((v) => !v)}>{open ? 'Hide details' : 'View details'}</button>
        <button className="icon-btn" onClick={onRemove} aria-label={`Remove ${doc.name}`}><Trash2 size={15} /></button>
      </div>
      {open && <div className="document-detail"><p>{doc.note}</p>{doc.textPreview && <pre>{doc.textPreview}</pre>}{doc.rows.length > 0 && <div className="data-table-wrap"><table className="data-table"><thead><tr>{Object.keys(doc.rows[0]).map((k) => <th key={k}>{k}</th>)}</tr></thead><tbody>{doc.rows.slice(0, 12).map((row, i) => <tr key={i}>{Object.values(row).map((v, j) => <td key={j}>{v}</td>)}</tr>)}</tbody></table></div>}</div>}
    </article>
  )
}

function BOQPanel({ items, onChange, project }: { items: BOQItem[]; onChange: (items: BOQItem[]) => void; project: Project }) {
  const total = boqTotal(items)
  function add() {
    onChange([...items, { id: `b-${Date.now()}`, section: 'Unassigned', description: '', quantity: null, unit: '', rate: null, amount: null, source: 'Manually entered', confidence: 'high' }])
  }
  function updateItem(id: string, partial: Partial<BOQItem>) {
    onChange(items.map((i) => i.id === id ? { ...i, ...partial } : i))
  }
  return (
    <div className="panel-stack">
      <header className="content-header">
        <div><p className="meta-label">BOQ & estimate</p><h1>Review every line</h1><p>Calculations are performed in application code. Original values are never silently replaced.</p></div>
        <button className="btn btn-primary" onClick={add}><Plus size={16} /> Add line</button>
      </header>
      {project.budget > 0 && <div className="mini-summary"><span>Estimate total <strong className="num">{formatNaira(total)}</strong></span><span>Budget <strong className="num">{formatNaira(project.budget)}</strong></span><span>Variance <strong className="num">{formatNaira(project.budget - total)}</strong></span></div>}
      {items.length ? (
        <div className="data-table-wrap table-card">
          <table className="data-table">
            <thead><tr><th>Section</th><th>Description</th><th>Qty</th><th>Unit</th><th>Rate (â‚¦)</th><th>Amount (â‚¦)</th><th>Source / confidence</th><th aria-label="Remove" /></tr></thead>
            <tbody>
              {items.map((item) => {
                const calc = item.quantity != null && item.rate != null ? item.quantity * item.rate : null
                const mismatch = calc != null && item.amount != null && Math.abs(calc - item.amount) > 1
                return (
                  <tr key={item.id} className={mismatch ? 'row-flag' : ''}>
                    <td><input className="cell-input" value={item.section} onChange={(e) => updateItem(item.id, { section: e.target.value })} aria-label="Section" /></td>
                    <td><input className="cell-input wide" value={item.description} onChange={(e) => updateItem(item.id, { description: e.target.value })} aria-label="Description" /></td>
                    <td><input className="cell-input num-cell" inputMode="decimal" value={item.quantity ?? ''} onChange={(e) => updateItem(item.id, { quantity: parseNumber(e.target.value) })} aria-label="Quantity" /></td>
                    <td><input className="cell-input small" value={item.unit} onChange={(e) => updateItem(item.id, { unit: e.target.value })} aria-label="Unit" /></td>
                    <td><input className="cell-input num-cell" inputMode="decimal" value={item.rate ?? ''} onChange={(e) => updateItem(item.id, { rate: parseNumber(e.target.value) })} aria-label="Rate" /></td>
                    <td><input className="cell-input num-cell" inputMode="decimal" value={item.amount ?? ''} onChange={(e) => updateItem(item.id, { amount: parseNumber(e.target.value) })} aria-label="Amount" />{mismatch && <span className="cell-flag">Expected {formatNaira(calc ?? 0)}</span>}</td>
                    <td><span className="source-cell">{item.source}</span><span className={`confidence ${item.confidence}`}>{item.confidence} confidence</span></td>
                    <td><button className="icon-btn" onClick={() => onChange(items.filter((i) => i.id !== item.id))} aria-label={`Remove ${item.description || 'BOQ line'}`}><Trash2 size={15} /></button></td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot><tr><td colSpan={5}>Estimated total</td><td className="num total-cell">{formatNaira(total)}</td><td colSpan={2}>Recalculated from visible values</td></tr></tfoot>
          </table>
        </div>
      ) : <div className="content-card"><EmptyState icon={ClipboardList} title="No BOQ lines" text="Upload a BOQ or add a line manually. Each row can be corrected before it affects calculations." /></div>}
    </div>
  )
}

function QuotesPanel({ quotes, onChange }: { quotes: QuoteItem[]; onChange: (quotes: QuoteItem[]) => void }) {
  const groups = quoteGroups(quotes)
  function add() {
    onChange([...quotes, {
      id: `q-${Date.now()}`, supplier: '', location: '', date: new Date().toISOString().slice(0, 10), description: '', spec: '',
      quantity: 1, unit: '', unitRate: 0, delivery: 0, total: 0, validity: '', source: 'Manually entered', comparableGroup: `group-${Date.now()}`,
    }])
  }
  function updateQuote(id: string, partial: Partial<QuoteItem>) { onChange(quotes.map((q) => q.id === id ? { ...q, ...partial } : q)) }
  return (
    <div className="panel-stack">
      <header className="content-header">
        <div><p className="meta-label">Supplier quotations</p><h1>Compare like with like</h1><p>Grouping requires matching specification, unit and quantity. Different locations and delivery terms stay visible.</p></div>
        <button className="btn btn-primary" onClick={add}><Plus size={16} /> Add quotation</button>
      </header>
      {Object.entries(groups).map(([group, list]) => {
        const sorted = [...list].sort((a, b) => a.total - b.total)
        return (
          <section className="content-card" key={group}>
            <div className="card-head"><div><p className="meta-label">Comparable group</p><h2>{group}</h2></div><span className="status-pill info">{list.length} offer(s)</span></div>
            <div className="data-table-wrap"><table className="data-table"><thead><tr><th>Supplier</th><th>Description / specification</th><th>Qty + unit</th><th>Unit rate</th><th>Delivery</th><th>Landed total</th><th>Source</th><th /></tr></thead>
              <tbody>{sorted.map((q) => <tr key={q.id} className={q.id === sorted[0].id ? 'row-best' : ''}>
                <td><input className="cell-input" value={q.supplier} onChange={(e) => updateQuote(q.id, { supplier: e.target.value })} aria-label="Supplier" /><span className="source-cell">{q.location || 'Location not stated'}</span></td>
                <td><input className="cell-input wide" value={q.description} onChange={(e) => updateQuote(q.id, { description: e.target.value })} aria-label="Description" /><input className="cell-input" value={q.spec} onChange={(e) => updateQuote(q.id, { spec: e.target.value })} aria-label="Specification" /></td>
                <td><input className="cell-input num-cell" inputMode="decimal" value={q.quantity} onChange={(e) => updateQuote(q.id, { quantity: parseNumber(e.target.value) ?? 0 })} aria-label="Quantity" /><input className="cell-input small" value={q.unit} onChange={(e) => updateQuote(q.id, { unit: e.target.value })} aria-label="Unit" /></td>
                <td><input className="cell-input num-cell" inputMode="decimal" value={q.unitRate} onChange={(e) => updateQuote(q.id, { unitRate: parseNumber(e.target.value) ?? 0 })} aria-label="Unit rate" /></td>
                <td><input className="cell-input num-cell" inputMode="decimal" value={q.delivery} onChange={(e) => updateQuote(q.id, { delivery: parseNumber(e.target.value) ?? 0 })} aria-label="Delivery" /></td>
                <td><input className="cell-input num-cell" inputMode="decimal" value={q.total} onChange={(e) => updateQuote(q.id, { total: parseNumber(e.target.value) ?? 0 })} aria-label="Total" />{q.id === sorted[0].id && list.length > 1 && <span className="cell-good">Lowest landed total</span>}</td>
                <td><span className="source-cell">{q.source}</span><span className="source-cell">{q.date} Â· valid {q.validity || 'not stated'}</span></td>
                <td><button className="icon-btn" onClick={() => onChange(quotes.filter((item) => item.id !== q.id))} aria-label={`Remove ${q.supplier || 'quotation'}`}><Trash2 size={15} /></button></td>
              </tr>)}</tbody>
            </table></div>
            <p className="fine-print">Specifications are user-supplied. A lower-priced offer is not automatically better; confirm grade, size, brand, delivery and payment terms before deciding.</p>
          </section>
        )
      })}
      {!quotes.length && <div className="content-card"><EmptyState icon={FileSpreadsheet} title="No quotations yet" text="Add supplier quotations with matching specification and unit to produce a fair comparison." /></div>}
    </div>
  )
}

function SpendPanel({ transactions, onChange, budget, estimate }: { transactions: Transaction[]; onChange: (t: Transaction[]) => void; budget: number; estimate: number }) {
  const actual = spentActual(transactions)
  const committed = committedCost(transactions)
  const duplicateFindings = duplicateTransactions(transactions)
  function add() {
    onChange([...transactions, {
      id: `t-${Date.now()}`, date: new Date().toISOString().slice(0, 10), payee: '', type: 'Invoice', reference: '', description: '',
      category: 'Unassigned', amount: 0, status: 'Unpaid', source: 'Manually entered', linked: '',
    }])
  }
  function updateTx(id: string, partial: Partial<Transaction>) { onChange(transactions.map((t) => t.id === id ? { ...t, ...partial } : t)) }
  return (
    <div className="panel-stack">
      <header className="content-header">
        <div><p className="meta-label">Expenditure</p><h1>Estimated, quoted, committed and actual</h1><p>Each figure is calculated separately and explained. Invoices and receipts are not merged into one unexplained number.</p></div>
        <button className="btn btn-primary" onClick={add}><Plus size={16} /> Add record</button>
      </header>
      <div className="stat-grid four">
        <Stat label="Budget" value={formatNaira(budget)} note="Entered by user" tone="neutral" />
        <Stat label="Working estimate" value={formatNaira(estimate)} note="From BOQ" tone="neutral" />
        <Stat label="Committed" value={formatNaira(committed)} note="All recorded invoices + receipts" tone="neutral" />
        <Stat label="Actual" value={formatNaira(actual)} note="Paid + confirmed part payments" tone="teal" />
      </div>
      {duplicateFindings.length > 0 && <div className="inline-warning"><AlertTriangle size={18} /><div><strong>{duplicateFindings.length} possible duplicate record(s)</strong><p>{duplicateFindings[0].detected}</p></div></div>}
      {transactions.length ? (
        <div className="data-table-wrap table-card"><table className="data-table"><thead><tr><th>Date</th><th>Type</th><th>Payee</th><th>Reference / description</th><th>Category</th><th>Amount</th><th>Status</th><th>Confirmed paid</th><th>Source / link</th><th /></tr></thead>
          <tbody>{transactions.map((tx) => <tr key={tx.id} className={tx.flag ? 'row-flag' : ''}>
            <td><input className="cell-input" type="date" value={tx.date} onChange={(e) => updateTx(tx.id, { date: e.target.value })} aria-label="Date" /></td>
            <td><select className="cell-input" value={tx.type} onChange={(e) => updateTx(tx.id, { type: e.target.value as Transaction['type'] })} aria-label="Type"><option>Invoice</option><option>Receipt</option></select></td>
            <td><input className="cell-input" value={tx.payee} onChange={(e) => updateTx(tx.id, { payee: e.target.value })} aria-label="Payee" /></td>
            <td><input className="cell-input" value={tx.reference} onChange={(e) => updateTx(tx.id, { reference: e.target.value })} aria-label="Reference" /><input className="cell-input wide" value={tx.description} onChange={(e) => updateTx(tx.id, { description: e.target.value })} aria-label="Description" /></td>
            <td><input className="cell-input" value={tx.category} onChange={(e) => updateTx(tx.id, { category: e.target.value })} aria-label="Category" /></td>
            <td><input className="cell-input num-cell" inputMode="decimal" value={tx.amount} onChange={(e) => updateTx(tx.id, { amount: parseNumber(e.target.value) ?? 0 })} aria-label="Amount" /></td>
            <td><select className="cell-input" value={tx.status} onChange={(e) => {
              const status = e.target.value as Transaction['status']
              updateTx(tx.id, { status, ...(status === 'Partially paid' ? {} : { paidAmount: undefined }) })
            }} aria-label="Payment status"><option>Unpaid</option><option>Partially paid</option><option>Paid</option></select></td>
            <td>
              <input
                className="cell-input num-cell"
                inputMode="decimal"
                value={tx.paidAmount ?? ''}
                onChange={(e) => updateTx(tx.id, { paidAmount: parseNumber(e.target.value) ?? undefined })}
                aria-label={`Confirmed paid amount for ${tx.reference || tx.payee || 'record'}`}
                placeholder={tx.status === 'Partially paid' ? 'Required' : 'â€”'}
                disabled={tx.status !== 'Partially paid'}
              />
            </td>
            <td><span className="source-cell">{tx.source}</span><span className="source-cell">{tx.linked}</span>{tx.flag && <span className="cell-flag">{tx.flag}</span>}</td>
            <td><button className="icon-btn" onClick={() => onChange(transactions.filter((t) => t.id !== tx.id))} aria-label={`Remove ${tx.reference || 'transaction'}`}><Trash2 size={15} /></button></td>
          </tr>)}</tbody>
        </table></div>
      ) : <div className="content-card"><EmptyState icon={CircleDollarSign} title="No expenditure records" text="Add invoices and receipts as they arrive. Payment status controls how actual spend is calculated." /></div>}
      <p className="fine-print">Committed cost is the sum of stated invoice and receipt amounts. Actual spend counts Paid records in full and only the confirmed amount entered for Partially paid records. No percentage of a partial record is assumed.</p>
    </div>
  )
}

function FindingsPanel({ findings, onChange, base }: { findings: Finding[]; onChange: (f: Finding[]) => void; base: Finding[] }) {
  const [filter, setFilter] = useState<'all' | 'open' | 'resolved'>('open')
  const visible = findings.filter((f) => filter === 'all' ? true : filter === 'resolved' ? f.status === 'Resolved' : f.status !== 'Resolved')
  function setStatus(id: string, status: Finding['status']) {
    if (base.some((f) => f.id === id)) onChange(base.map((f) => f.id === id ? { ...f, status } : f))
    else onChange([...base, ...findings.filter((f) => f.status !== 'Resolved' || f.id !== id)].map((f) => f.id === id ? { ...f, status } : f))
  }
  return (
    <div className="panel-stack">
      <header className="content-header">
        <div><p className="meta-label">Findings</p><h1>Review flags, not verdicts</h1><p>Every finding states what was detected, why it matters and the evidence behind it.</p></div>
        <div className="segmented" role="group" aria-label="Filter findings">{(['open', 'resolved', 'all'] as const).map((f) => <button key={f} className={filter === f ? 'is-active' : ''} onClick={() => setFilter(f)}>{f[0].toUpperCase() + f.slice(1)}</button>)}</div>
      </header>
      {visible.length ? <div className="finding-list">{visible.map((f) => <article className={`finding-card severity-${f.severity}`} key={f.id}>
        <div className="finding-head"><div><span className={`status-pill ${f.severity === 'high' ? 'bad' : f.severity === 'medium' ? 'warn' : 'info'}`}><span className="dot" />{f.severity} priority</span><span className="finding-category">{f.category}</span></div><select className="status-select" value={f.status} onChange={(e) => setStatus(f.id, e.target.value as Finding['status'])} aria-label={`Status for ${f.title}`}><option>Open</option><option>Under review</option><option>Resolved</option></select></div>
        <h2>{f.title}</h2>
        <dl className="finding-detail"><div><dt>What was detected</dt><dd>{f.detected}</dd></div><div><dt>Why it matters</dt><dd>{f.why}</dd></div><div><dt>Evidence</dt><dd>{f.evidence}</dd></div><div><dt>Recommended next step</dt><dd>{f.action}</dd></div></dl>
      </article>)}</div> : <div className="content-card"><EmptyState icon={ShieldCheck} title="No findings in this view" text="Flags are generated from BOQ arithmetic, duplicate records and the supplied findings register." /></div>}
    </div>
  )
}

function AnalystPanel({ state, findings, }: { state: WorkspaceState; findings: Finding[] }) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true); setError(''); setAnswer(null)
    try {
      if (isRemoteAnalystConfigured()) {
        const remote = await askAnalyst({ question, project: state.project, records: { boq: state.boq, quotes: state.quotes, transactions: state.transactions, findings } })
        setAnswer({ text: remote.text, evidence: remote.evidence, status: remote.status })
      } else {
        setAnswer(answerQuestion(question, state.project!, state.boq, state.quotes, state.transactions, findings))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The analyst could not answer right now.')
    } finally { setLoading(false) }
  }
  const prompts = ['How much have I spent so far?', 'What is left in the budget?', 'Compare the quotations', 'What should I investigate?']
  return (
    <div className="panel-stack">
      <header className="content-header">
        <div><p className="meta-label">AI analyst</p><h1>Ask only from the evidence</h1><p>Answers use this projectâ€™s records and show the evidence used. No live prices or external supplier data are invented.</p></div>
        <span className="status-pill info">{isRemoteAnalystConfigured() ? 'Gemini analyst' : 'Local deterministic analyst'}</span>
      </header>
      <div className="analyst-card">
        <div className="prompt-chips">{prompts.map((p) => <button key={p} onClick={() => setQuestion(p)}>{p}</button>)}</div>
        <form onSubmit={submit} className="analyst-form">
          <label className="sr-only" htmlFor="analyst-question">Question</label>
          <input id="analyst-question" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask a question about this projectâ€¦" />
          <button className="btn btn-primary" type="submit" disabled={loading || !question.trim()}>{loading ? <Loader2 size={16} className="spin" /> : <Send size={16} />} Ask</button>
        </form>
        {error && <div className="inline-warning" role="alert"><AlertTriangle size={18} /><p>{error}</p></div>}
        {answer && <div className={`analyst-answer ${answer.status === 'insufficient' ? 'is-insufficient' : ''}`}>
          <p className="meta-label">{answer.status === 'insufficient' ? 'Insufficient evidence' : 'Answer from current records'}</p>
          <p>{answer.text}</p>
          {answer.evidence.length > 0 && <div className="evidence-box"><p className="meta-label">Evidence used</p><ul>{answer.evidence.map((e, i) => <li key={i}>{e}</li>)}</ul></div>}
          <p className="fine-print">This is decision support, not certified quantity-surveying, engineering, legal or financial advice.</p>
        </div>}
        {!answer && <div className="analyst-empty"><MessageSquareText size={26} /><p>Ask about spend, budget, quotations, discrepancies or missing information.</p></div>}
      </div>
    </div>
  )
}

function ReportPanel({ state, findings, estimate, actual, committed }: { state: WorkspaceState; findings: Finding[]; estimate: number; actual: number; committed: number }) {
  const name = state.project?.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase() ?? 'project'
  function exportJson() {
    download(`${name}-structrar-export.json`, JSON.stringify(state, null, 2), 'application/json')
  }
  function exportCsv() {
    const rows = [
      ['Section', 'Description', 'Quantity', 'Unit', 'Rate', 'Amount', 'Source', 'Confidence'],
      ...state.boq.map((i) => [i.section, i.description, String(i.quantity ?? ''), i.unit, String(i.rate ?? ''), String(i.amount ?? ''), i.source, i.confidence]),
    ]
    download(`${name}-boq.csv`, rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv')
  }
  function exportFindingsCsv() {
    const rows = [['Title', 'Category', 'Severity', 'Detected', 'Evidence', 'Status'], ...findings.map((f) => [f.title, f.category, f.severity, f.detected, f.evidence, f.status])]
    download(`${name}-findings.csv`, rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv')
  }
  return (
    <div className="panel-stack">
      <header className="content-header">
        <div><p className="meta-label">Report</p><h1>Export the evidence trail</h1><p>Download structured project data and review findings. Original source files remain separate and unchanged.</p></div>
        <button className="btn btn-primary" onClick={() => window.print()}><Download size={16} /> Print / save PDF</button>
      </header>
      <div className="report-layout">
        <div className="content-card report-summary">
          <p className="meta-label">Project intelligence summary</p>
          <h2>{state.project?.name}</h2>
          <p className="report-meta">Generated {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} Â· {state.project?.location}</p>
          <dl className="report-stats"><div><dt>Budget</dt><dd className="num">{formatNaira(state.project?.budget ?? 0)}</dd></div><div><dt>Working estimate</dt><dd className="num">{formatNaira(estimate)}</dd></div><div><dt>Committed cost</dt><dd className="num">{formatNaira(committed)}</dd></div><div><dt>Actual recorded spend</dt><dd className="num">{formatNaira(actual)}</dd></div></dl>
          <h3>Records analysed</h3>
          <p>{state.documents.length} document(s), {state.boq.length} BOQ line(s), {state.quotes.length} quotation(s), {state.transactions.length} transaction(s), {state.progress.length} progress update(s).</p>
          <h3>Open findings</h3>
          {findings.filter((f) => f.status !== 'Resolved').length ? <ul className="report-findings">{findings.filter((f) => f.status !== 'Resolved').map((f) => <li key={f.id}><strong>{f.title}</strong><span>{f.evidence}</span></li>)}</ul> : <p>No open findings.</p>}
          <h3>Limitations</h3>
          <p>Figures depend on the completeness and accuracy of user-supplied records. Low-confidence extractions and missing values are identified in the workspace. This report does not verify construction quality or replace professional judgement.</p>
        </div>
        <div className="content-card export-card">
          <h2>Exports</h2>
          <button className="export-btn" onClick={exportJson}><Download size={17} /><span><strong>Structured project data</strong><small>JSON Â· full workspace state</small></span></button>
          <button className="export-btn" onClick={exportCsv}><Download size={17} /><span><strong>BOQ lines</strong><small>CSV Â· amounts and source references</small></span></button>
          <button className="export-btn" onClick={exportFindingsCsv}><Download size={17} /><span><strong>Findings register</strong><small>CSV Â· evidence and status</small></span></button>
          <button className="export-btn" onClick={() => window.print()}><Download size={17} /><span><strong>Project report</strong><small>PDF via browser print dialog</small></span></button>
          <p className="fine-print">Exports are the way to keep a copy of your work. Do not rely on temporary browser storage as permanent project storage.</p>
        </div>
      </div>
    </div>
  )
}

function download(filename: string, contents: string, mime: string) {
  const blob = new Blob([contents], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}


