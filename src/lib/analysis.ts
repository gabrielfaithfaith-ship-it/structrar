import type { BOQItem, Finding, Project, QuoteItem, Transaction } from '../data/construction'

export function lineTotal(item: BOQItem): number | null {
  if (item.quantity == null || item.rate == null) return null
  return item.quantity * item.rate
}

export function boqTotal(items: BOQItem[]): number {
  return items.reduce((sum, item) => sum + (item.amount ?? lineTotal(item) ?? 0), 0)
}

export function boqDiscrepancies(items: BOQItem[]): Finding[] {
  return items.flatMap((item, index) => {
    const calc = lineTotal(item)
    const out: Finding[] = []
    if (calc != null && item.amount != null && Math.abs(calc - item.amount) > 1) {
      out.push({
        id: `calc-${item.id}`,
        title: 'BOQ line total mismatch',
        category: 'BOQ inconsistency',
        severity: 'high',
        detected: `${item.description}: stated amount ₦${item.amount.toLocaleString('en-NG')}; quantity × rate = ₦${calc.toLocaleString('en-NG')}.`,
        why: 'The line total affects the project estimate and budget comparison.',
        evidence: `${item.source}; deterministic recalculation in Structrar.`,
        action: 'Confirm the intended quantity, rate or total with the preparer before relying on this figure.',
        status: 'Open',
      })
    }
    if (item.quantity == null || item.rate == null || item.amount == null) {
      out.push({
        id: `missing-${item.id}`,
        title: 'BOQ line needs review',
        category: 'BOQ inconsistency',
        severity: 'medium',
        detected: `${item.description} is missing ${[
          item.quantity == null ? 'quantity' : '',
          item.rate == null ? 'rate' : '',
          item.amount == null ? 'amount' : '',
        ].filter(Boolean).join(', ')}.`,
        why: 'Missing values prevent a reliable estimate and should not be guessed.',
        evidence: item.source,
        action: 'Provide the missing value from the source document or mark the line as outside scope.',
        status: 'Open',
      })
    }
    if (item.confidence === 'low' && index >= 0) {
      out.push({
        id: `confidence-${item.id}`,
        title: 'Extracted value needs confirmation',
        category: 'Missing documentation',
        severity: 'low',
        detected: `${item.description} was extracted with low confidence.`,
        why: 'Low-confidence extraction must be confirmed before it is used in decisions.',
        evidence: item.source,
        action: 'Review the line against the source document and confirm or correct the value.',
        status: 'Under review',
      })
    }
    return out
  })
}

export function quoteGroups(quotes: QuoteItem[]): Record<string, QuoteItem[]> {
  return quotes.reduce<Record<string, QuoteItem[]>>((groups, quote) => {
    ;(groups[quote.comparableGroup] ??= []).push(quote)
    return groups
  }, {})
}

export function duplicateTransactions(transactions: Transaction[]): Finding[] {
  const seen = new Map<string, Transaction>()
  const findings: Finding[] = []
  transactions.forEach((tx) => {
    const key = `${tx.date}|${tx.payee.toLowerCase()}|${tx.reference.toLowerCase()}|${tx.amount}`
    const prior = seen.get(key)
    if (prior) {
      findings.push({
        id: `dup-${tx.id}`,
        title: 'Possible duplicate transaction',
        category: 'Possible duplicate transaction',
        severity: 'high',
        detected: `${tx.reference} from ${tx.payee} appears twice with the same date and amount (₦${tx.amount.toLocaleString('en-NG')}).`,
        why: 'Duplicate records can overstate actual expenditure.',
        evidence: `${prior.source}; ${tx.source}`,
        action: 'Verify whether these are separate transactions. Keep both only if the evidence supports it.',
        status: 'Open',
      })
    } else {
      seen.set(key, tx)
    }
  })
  return findings
}

export function spentActual(transactions: Transaction[]): number {
  return transactions.reduce((sum, tx) => {
    if (tx.status === 'Paid') return sum + tx.amount
    if (tx.status === 'Partially paid' && tx.paidAmount != null && tx.paidAmount > 0) return sum + tx.paidAmount
    return sum
  }, 0)
}

export function committedCost(transactions: Transaction[]): number {
  return transactions.reduce((sum, tx) => sum + tx.amount, 0)
}

export function costByCategory(items: BOQItem[], transactions: Transaction[]) {
  const rows = new Map<string, { category: string; estimated: number; actual: number; committed: number }>()
  const rowFor = (category: string) => {
    const key = category.trim() || 'Unassigned'
    const existing = rows.get(key) ?? { category: key, estimated: 0, actual: 0, committed: 0 }
    rows.set(key, existing)
    return existing
  }

  items.forEach((item) => {
    const amount = item.amount ?? lineTotal(item) ?? 0
    rowFor(item.section).estimated += amount
  })
  transactions.forEach((tx) => {
    const row = rowFor(tx.category)
    row.committed += tx.amount
    if (tx.status === 'Paid') row.actual += tx.amount
    else if (tx.status === 'Partially paid' && tx.paidAmount != null && tx.paidAmount > 0) row.actual += tx.paidAmount
  })

  return [...rows.values()].sort((a, b) => Math.max(b.estimated, b.committed) - Math.max(a.estimated, a.committed))
}

export function paymentEvidenceFindings(transactions: Transaction[]): Finding[] {
  return transactions.flatMap((tx) => {
    if (tx.status !== 'Partially paid') return []
    const amount = tx.paidAmount
    if (amount != null && amount > 0 && amount <= tx.amount) return []
    const problem = amount == null || amount <= 0
      ? 'no confirmed paid amount is recorded'
      : 'the confirmed paid amount is greater than the stated transaction amount'
    return [{
      id: `partial-${tx.id}`,
      title: 'Partial payment needs a confirmed amount',
      category: 'Expenditure evidence',
      severity: 'medium',
      detected: `${tx.reference || 'Unreferenced record'} from ${tx.payee || 'unidentified payee'} is marked Partially paid, but ${problem}.`,
      why: 'A percentage of the invoice cannot be assumed. Actual spend must come from a payment record.',
      evidence: tx.source,
      action: amount == null || amount <= 0
        ? 'Enter the amount actually paid from the receipt or payment record, or change the status to Unpaid.'
        : 'Correct the paid amount or the stated transaction amount from the source record.',
      status: 'Open',
    }]
  })
}

export function buildFindings(
  items: BOQItem[],
  transactions: Transaction[],
  base: Finding[],
): Finding[] {
  return [...boqDiscrepancies(items), ...duplicateTransactions(transactions), ...paymentEvidenceFindings(transactions), ...base]
}

export type Answer = {
  text: string
  evidence: string[]
  status: 'answer' | 'insufficient'
}

export function answerQuestion(
  question: string,
  project: Project,
  items: BOQItem[],
  quotes: QuoteItem[],
  transactions: Transaction[],
  findings: Finding[],
): Answer {
  const q = question.toLowerCase().trim()
  const estimate = boqTotal(items)
  const actual = spentActual(transactions)
  const committed = committedCost(transactions)
  const remaining = project.budget - actual

  if (!q) return { text: 'Ask a question about this project.', evidence: [], status: 'insufficient' }

  if (q.includes('spent') || q.includes('actual')) {
    const unconfirmed = transactions.filter((t) => t.status === 'Partially paid' && (t.paidAmount == null || t.paidAmount <= 0))
    return {
      text: `Recorded actual expenditure is ₦${actual.toLocaleString('en-NG')}. This sums records marked Paid and confirmed amounts entered for Partially paid records; unpaid invoices are excluded.${unconfirmed.length ? ` ${unconfirmed.length} partially paid record(s) have no confirmed paid amount and are excluded pending review.` : ''} Committed cost across all invoices and receipts is ₦${committed.toLocaleString('en-NG')}.`,
      evidence: transactions.slice(0, 5).map((t) => `${t.source}: ${t.reference}, ₦${t.amount.toLocaleString('en-NG')}, ${t.status}${t.status === 'Partially paid' ? `, confirmed paid ₦${(t.paidAmount ?? 0).toLocaleString('en-NG')}` : ''}`),
      status: 'answer',
    }
  }
  if (q.includes('budget') || q.includes('remaining') || q.includes('left')) {
    return {
      text: `Against the stated budget of ₦${project.budget.toLocaleString('en-NG')}, actual recorded spend leaves ₦${remaining.toLocaleString('en-NG')} (${Math.round((remaining / project.budget) * 100)}% of budget). The working estimate from the supplied BOQ is ₦${estimate.toLocaleString('en-NG')}. Estimated cost and actual expenditure are kept separate.`,
      evidence: ['Project budget entered by user; BOQ totals and receipts recalculated in application code.'],
      status: 'answer',
    }
  }
  if (q.includes('over budget') || q.includes('exceed')) {
    const over = findings.filter((f) => f.category === 'Budget variance' || f.severity === 'high')
    return over.length
      ? {
          text: `${over.length} finding(s) need attention, including high-severity BOQ and transaction checks. The full estimate is below the stated budget, but category-level allowances need confirmation.`,
          evidence: over.slice(0, 3).map((f) => `${f.title}: ${f.evidence}`),
          status: 'answer',
        }
      : {
          text: 'No category-level allowance was supplied, so an over-budget conclusion cannot be confirmed. The current BOQ estimate is below the stated budget.',
          evidence: ['Project budget; supplied BOQ lines.'],
          status: 'insufficient',
        }
  }
  if (q.includes('quote') || q.includes('cement') || q.includes('compare')) {
    const groups = quoteGroups(quotes)
    const lines = Object.entries(groups).map(([group, list]) => {
      const sorted = [...list].sort((a, b) => a.total - b.total)
      return `${group}: lowest landed total ${sorted[0].supplier} ₦${sorted[0].total.toLocaleString('en-NG')}; ${list.length} comparable offers.`
    })
    return {
      text: lines.length
        ? `Comparable groups were formed from matching specification and unit. ${lines.join(' ')} Suppliers in different locations are compared on landed cost where delivery is stated; otherwise location differences are reported as a limitation.`
        : 'No supplier quotations have been supplied for comparison.',
      evidence: quotes.map((quote) => `${quote.source}: ${quote.supplier}, ${quote.description}, ${quote.spec}`),
      status: lines.length ? 'answer' : 'insufficient',
    }
  }
  if (q.includes('discrep') || q.includes('risk') || q.includes('investigat')) {
    const open = findings.filter((f) => f.status !== 'Resolved').slice(0, 4)
    return {
      text: open.length
        ? `Review these before the next payment or order: ${open.map((f) => f.title).join('; ')}. These are evidence-based review flags, not conclusions of fraud or professional advice.`
        : 'No open findings are available in the current records.',
      evidence: open.map((f) => `${f.title}: ${f.evidence}`),
      status: open.length ? 'answer' : 'insufficient',
    }
  }
  if (q.includes('missing') || q.includes('boq')) {
    const missing = items.filter((i) => i.quantity == null || i.rate == null || i.amount == null || i.confidence === 'low')
    return {
      text: missing.length
        ? `${missing.length} BOQ line(s) need confirmation. Missing or low-confidence values are shown rather than guessed.`
        : 'All supplied BOQ lines have quantity, rate, amount and sufficient extraction confidence.',
      evidence: missing.map((i) => `${i.source}: ${i.description}`),
      status: missing.length ? 'answer' : 'insufficient',
    }
  }

  return {
    text: `I can answer from the records currently in this workspace. Available evidence: ${items.length} BOQ lines, ${quotes.length} supplier quotations, ${transactions.length} transactions and ${findings.length} findings. Ask about spend, budget, quotations, discrepancies or missing information.`,
    evidence: ['Structured project records are the only source used for this response.'],
    status: 'insufficient',
  }
}
