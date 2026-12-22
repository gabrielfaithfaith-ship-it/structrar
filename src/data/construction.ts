export type Confidence = 'high' | 'medium' | 'low'

export interface BOQItem {
  id: string
  section: string
  description: string
  quantity: number | null
  unit: string
  rate: number | null
  amount: number | null
  source: string
  confidence: Confidence
  flag?: string
}

export interface QuoteItem {
  id: string
  supplier: string
  location: string
  date: string
  description: string
  spec: string
  quantity: number
  unit: string
  unitRate: number
  delivery: number
  total: number
  validity: string
  source: string
  comparableGroup: string
}

export interface Transaction {
  id: string
  date: string
  payee: string
  type: 'Invoice' | 'Receipt'
  reference: string
  description: string
  category: string
  amount: number
  status: 'Paid' | 'Unpaid' | 'Partially paid'
  paidAmount?: number
  source: string
  linked: string
  flag?: string
}

export interface Finding {
  id: string
  title: string
  category: string
  severity: 'high' | 'medium' | 'low'
  detected: string
  why: string
  evidence: string
  action: string
  status: 'Open' | 'Under review' | 'Resolved'
}

export interface ProgressUpdate {
  date: string
  activity: string
  reported: number
  note: string
  amountClaimed: number | null
  evidence: string
}

export interface Project {
  name: string
  location: string
  state: string
  buildingType: string
  stage: string
  budget: number
}

export const sampleProject: Project = {
  name: '3-Bedroom Bungalow — Adeyemi Residence',
  location: 'Lekki, Lagos',
  state: 'Lagos',
  buildingType: 'Bungalow (3-bedroom)',
  stage: 'Construction / Procurement',
  budget: 65000000,
}

export const sampleBOQ: BOQItem[] = [
  { id: 'b1', section: 'Substructure', description: 'Site clearance and setting out', quantity: 1, unit: 'lot', rate: 450000, amount: 450000, source: 'BOQ p.1, row 1', confidence: 'high' },
  { id: 'b2', section: 'Substructure', description: 'Trench excavation for strip foundation', quantity: 85, unit: 'm³', rate: 4500, amount: 382500, source: 'BOQ p.1, row 4', confidence: 'high' },
  { id: 'b3', section: 'Substructure', description: 'Concrete blinding (1:4:8)', quantity: 18, unit: 'm³', rate: 62000, amount: 1116000, source: 'BOQ p.2, row 7', confidence: 'high' },
  { id: 'b4', section: 'Substructure', description: 'Reinforced concrete strip foundation (1:2:4)', quantity: 24, unit: 'm³', rate: 185000, amount: 4440000, source: 'BOQ p.2, row 9', confidence: 'high', flag: 'Rate is above nearby Lagos-submitted quotation context for similar concrete class. Review specification and rate build-up.' },
  { id: 'b5', section: 'Blockwork', description: '225mm hollow sandcrete blockwork in foundation', quantity: 320, unit: 'm²', rate: 14500, amount: 4640000, source: 'BOQ p.3, row 12', confidence: 'high' },
  { id: 'b6', section: 'Blockwork', description: '225mm hollow sandcrete blockwork in superstructure', quantity: 480, unit: 'm²', rate: 15200, amount: 7296000, source: 'BOQ p.3, row 14', confidence: 'high' },
  { id: 'b7', section: 'Roofing', description: 'Long-span aluminium roofing sheets (0.55mm)', quantity: 210, unit: 'm²', rate: 18500, amount: 3885000, source: 'BOQ p.5, row 22', confidence: 'medium', flag: 'Thickness stated, but coating/profile not confirmed. Comparison requires matching specification.' },
  { id: 'b8', section: 'Roofing', description: 'Roof trusses (treated timber)', quantity: 1, unit: 'lot', rate: 2850000, amount: 2850000, source: 'BOQ p.5, row 24', confidence: 'high' },
  { id: 'b9', section: 'Finishes', description: 'Ceramic floor tiles (600x600mm) incl. laying', quantity: 165, unit: 'm²', rate: 18500, amount: 3052500, source: 'BOQ p.7, row 31', confidence: 'high' },
  { id: 'b10', section: 'Finishes', description: 'Internal wall rendering and emulsion paint', quantity: 540, unit: 'm²', rate: 6200, amount: 3348000, source: 'BOQ p.7, row 35', confidence: 'low', flag: 'Quantity could not be fully verified from the uploaded drawing extract. Professional verification required.' },
  { id: 'b11', section: 'Services', description: 'Electrical installation (first fix + fittings)', quantity: 1, unit: 'lot', rate: 3200000, amount: 3200000, source: 'BOQ p.8, row 40', confidence: 'medium' },
  { id: 'b12', section: 'Services', description: 'Plumbing installation and sanitary fittings', quantity: 1, unit: 'lot', rate: 2950000, amount: 2700000, source: 'BOQ p.8, row 44', confidence: 'high', flag: 'Line total (₦2,700,000) does not match qty × rate (₦2,950,000). Difference: ₦250,000.' },
]

export const sampleQuotes: QuoteItem[] = [
  { id: 'q1', supplier: 'Lagos Steel & Cement Co.', location: 'Lekki, Lagos', date: '2026-05-08', description: 'Portland cement (Dangote, 50kg)', spec: 'Grade 42.5R, 50kg bag', quantity: 300, unit: 'bag', unitRate: 9800, delivery: 45000, total: 2985000, validity: '14 days', source: 'Quote_LagosSteel.pdf', comparableGroup: 'cement-50kg' },
  { id: 'q2', supplier: 'BuildRight Supplies', location: 'Ikeja, Lagos', date: '2026-05-10', description: 'Cement 50kg (Dangote)', spec: 'Grade 42.5R, 50kg bag', quantity: 300, unit: 'bag', unitRate: 10200, delivery: 25000, total: 3085000, validity: '7 days', source: 'BuildRight_quote.jpg', comparableGroup: 'cement-50kg' },
  { id: 'q3', supplier: 'Mainland Materials Ltd.', location: 'Ibadan, Oyo', date: '2026-05-09', description: 'Dangote cement 50kg', spec: 'Grade 42.5R, 50kg bag', quantity: 300, unit: 'bag', unitRate: 9400, delivery: 180000, total: 3000000, validity: '10 days', source: 'Mainland_quote.pdf', comparableGroup: 'cement-50kg' },
  { id: 'q4', supplier: 'Lagos Steel & Cement Co.', location: 'Lekki, Lagos', date: '2026-05-08', description: '16mm reinforcement bar', spec: 'TMT, 12m length, high yield', quantity: 120, unit: 'length', unitRate: 12800, delivery: 35000, total: 1571000, validity: '14 days', source: 'Quote_LagosSteel.pdf', comparableGroup: 'rebar-16mm' },
  { id: 'q5', supplier: 'BuildRight Supplies', location: 'Ikeja, Lagos', date: '2026-05-10', description: '16mm iron rod', spec: 'TMT, 12m length', quantity: 120, unit: 'length', unitRate: 11900, delivery: 20000, total: 1448000, validity: '7 days', source: 'BuildRight_quote.jpg', comparableGroup: 'rebar-16mm' },
]

export const sampleTransactions: Transaction[] = [
  { id: 't1', date: '2026-05-12', payee: 'Lagos Steel & Cement Co.', type: 'Invoice', reference: 'INV-2041', description: 'Cement supply (300 bags) + delivery', category: 'Materials — Cement', amount: 2985000, status: 'Unpaid', source: 'INV-2041.pdf', linked: 'Q-01 / cement-50kg' },
  { id: 't2', date: '2026-05-13', payee: 'Lagos Steel & Cement Co.', type: 'Receipt', reference: 'RCT-8831', description: 'Payment for cement supply (INV-2041)', category: 'Materials — Cement', amount: 2985000, status: 'Paid', source: 'receipt_8831.jpg', linked: 'INV-2041' },
  { id: 't3', date: '2026-05-15', payee: 'BuildRight Supplies', type: 'Invoice', reference: 'BR-5520', description: '16mm reinforcement bars (120 lengths)', category: 'Materials — Reinforcement', amount: 1448000, status: 'Partially paid', source: 'BR-5520.pdf', linked: 'Q-05 / rebar-16mm' },
  { id: 't4', date: '2026-05-16', payee: 'Site Labour Team', type: 'Receipt', reference: 'RCT-0142', description: 'Foundation excavation labour (week 2)', category: 'Labour — Substructure', amount: 850000, status: 'Paid', source: 'labour_receipt_w2.jpg', linked: 'BOQ Substructure' },
  { id: 't5', date: '2026-05-16', payee: 'Site Labour Team', type: 'Receipt', reference: 'RCT-0142', description: 'Foundation excavation labour (week 2)', category: 'Labour — Substructure', amount: 850000, status: 'Paid', source: 'labour_receipt_w2_dup.jpg', linked: 'BOQ Substructure', flag: 'Possible duplicate: same payee, date, reference and amount as RCT-0142.' },
]

export const sampleFindings: Finding[] = [
  { id: 'f1', title: 'BOQ line total does not match quantity × rate', category: 'BOQ inconsistency', severity: 'high', detected: 'Plumbing installation line (BOQ p.8, row 44) shows amount ₦2,700,000 but 1 × ₦2,950,000 = ₦2,950,000.', why: 'A ₦250,000 understatement affects the estimate total and budget comparison.', evidence: 'BOQ p.8 row 44; calculated by application.', action: 'Confirm the correct rate or total with the quantity surveyor and update the BOQ.', status: 'Open' },
  { id: 'f2', title: 'Quotation comparison includes a different-location supplier', category: 'Supplier quotation difference', severity: 'medium', detected: 'Mainland Materials Ltd. (Ibadan) has the lowest unit rate for cement but adds ₦180,000 delivery to Lekki, Lagos.', why: 'Unit price alone is misleading when delivery cost and location differ.', evidence: 'Quote_LagosSteel.pdf, BuildRight_quote.jpg, Mainland_quote.pdf.', action: 'Compare landed cost (unit × qty + delivery) and confirm delivery timeline before ordering.', status: 'Open' },
  { id: 'f3', title: 'Possible duplicate receipt', category: 'Possible duplicate transaction', severity: 'high', detected: 'Two receipts share the same payee, date, reference (RCT-0142) and amount (₦850,000).', why: 'Duplicate records can overstate actual expenditure and distort budget tracking.', evidence: 'labour_receipt_w2.jpg, labour_receipt_w2_dup.jpg.', action: 'Confirm whether this is the same payment recorded twice. Mark as resolved or not applicable after review.', status: 'Open' },
  { id: 'f4', title: 'Roofing specification is incomplete in BOQ', category: 'Missing documentation', severity: 'medium', detected: 'BOQ lists “Long-span aluminium roofing sheets (0.55mm)” but coating/profile are not confirmed in the quote or drawing extract.', why: 'A price comparison is unreliable when specification details are missing.', evidence: 'BOQ p.5 row 22; drawing extract page 3 (low confidence).', action: 'Confirm thickness, profile, coating and colour in the specification before comparing quotations.', status: 'Under review' },
  { id: 'f5', title: 'Progress claim needs supporting evidence', category: 'Progress or schedule concern', severity: 'low', detected: 'Progress report states “Substructure 60% complete” with a ₦1,200,000 claim, but no delivery note or measured-work record is attached.', why: 'Payment decisions should be supported by evidence beyond a narrative update.', evidence: 'Progress_Report_2026-05-18.pdf.', action: 'Request measured work records, site photos with dates, or supervisor sign-off before approving the claim.', status: 'Open' },
]

export const sampleProgress: ProgressUpdate[] = [
  { date: '2026-05-04', activity: 'Site clearance & setting out', reported: 100, note: 'Site cleared and pegged. Setting out completed.', amountClaimed: 450000, evidence: 'Site photo + supervisor note' },
  { date: '2026-05-11', activity: 'Foundation excavation', reported: 100, note: 'Trench excavation completed to drawing depth.', amountClaimed: 382500, evidence: 'Progress report' },
  { date: '2026-05-18', activity: 'Substructure concrete & blockwork', reported: 60, note: 'Blinding completed; strip foundation cast in sections A-C. Section D pending.', amountClaimed: 1200000, evidence: 'Progress report (no measured record attached)' },
]

export function formatNaira(amount: number): string {
  return '₦' + amount.toLocaleString('en-NG')
}
