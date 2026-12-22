import {
  sampleBOQ,
  sampleFindings,
  sampleProgress,
  sampleProject,
  sampleQuotes,
  sampleTransactions,
  type BOQItem,
  type Finding,
  type ProgressUpdate,
  type Project,
  type QuoteItem,
  type Transaction,
} from '../data/construction'
import type { ImportedDocument } from '../services/documents'

export interface WorkspaceState {
  version: 1
  project: Project | null
  boq: BOQItem[]
  quotes: QuoteItem[]
  transactions: Transaction[]
  findings: Finding[]
  progress: ProgressUpdate[]
  documents: ImportedDocument[]
  illustrative: boolean
}

const KEY = 'structrar-workspace-v1'

export const emptyWorkspace: WorkspaceState = {
  version: 1,
  project: null,
  boq: [],
  quotes: [],
  transactions: [],
  findings: [],
  progress: [],
  documents: [],
  illustrative: false,
}

export function illustrativeWorkspace(): WorkspaceState {
  return {
    version: 1,
    project: { ...sampleProject },
    boq: sampleBOQ.map((item) => ({ ...item })),
    quotes: sampleQuotes.map((item) => ({ ...item })),
    transactions: sampleTransactions.map((item) => ({ ...item })),
    findings: sampleFindings.map((item) => ({ ...item })),
    progress: sampleProgress.map((item) => ({ ...item })),
    documents: [
      { id: 'd1', name: 'BOQ_3BR_Bungalow.pdf', type: 'BOQ', size: 482000, status: 'review', note: 'Illustrative extraction. 12 line items shown for review.', rows: [], textPreview: '', addedAt: '2026-05-06T09:00:00.000Z' },
      { id: 'd2', name: 'Quote_LagosSteel.pdf', type: 'Quotation', size: 218000, status: 'review', note: 'Illustrative extraction. 2 line items shown for review.', rows: [], textPreview: '', addedAt: '2026-05-08T09:00:00.000Z' },
      { id: 'd3', name: 'INV-2041.pdf', type: 'Invoice', size: 144000, status: 'review', note: 'Illustrative extraction. 1 transaction shown for review.', rows: [], textPreview: '', addedAt: '2026-05-12T09:00:00.000Z' },
    ],
    illustrative: true,
  }
}

export function loadWorkspace(): WorkspaceState {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return emptyWorkspace
    const parsed = JSON.parse(raw) as WorkspaceState
    if (parsed.version !== 1 || !parsed.project) return emptyWorkspace
    return parsed
  } catch {
    return emptyWorkspace
  }
}

export function saveWorkspace(state: WorkspaceState) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* ignore */
  }
}

export function clearWorkspace() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
}
