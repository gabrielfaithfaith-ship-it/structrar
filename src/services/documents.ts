export type Classification = 'BOQ' | 'Quotation' | 'Invoice' | 'Receipt' | 'Progress report' | 'Other'

export interface ImportedDocument {
  id: string
  name: string
  type: Classification
  size: number
  status: 'review' | 'unsupported' | 'error'
  note: string
  rows: Array<Record<string, string>>
  textPreview: string
  addedAt: string
}

const MAX_BYTES = 8 * 1024 * 1024

function classify(name: string): Classification {
  const n = name.toLowerCase()
  if (/(boq|bill|quantity)/.test(n)) return 'BOQ'
  if (/(quote|quotation|rfq)/.test(n)) return 'Quotation'
  if (/(invoice|inv-)/.test(n)) return 'Invoice'
  if (/(receipt|rct)/.test(n)) return 'Receipt'
  if (/(progress|site.?report|report)/.test(n)) return 'Progress report'
  return 'Other'
}

function parseDelimited(text: string): string[][] {
  const separator = text.split('\n')[0]?.includes('\t') ? '\t' : ','
  return text
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0)
    .map((line) => {
      const cells: string[] = []
      let current = ''
      let quoted = false
      for (let i = 0; i < line.length; i++) {
        const ch = line[i]
        if (ch === '"') {
          if (quoted && line[i + 1] === '"') {
            current += '"'
            i++
          } else {
            quoted = !quoted
          }
        } else if (ch === separator && !quoted) {
          cells.push(current.trim())
          current = ''
        } else {
          current += ch
        }
      }
      cells.push(current.trim())
      return cells
    })
}

export async function importFile(file: File): Promise<ImportedDocument> {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const type = classify(file.name)
  const base: ImportedDocument = {
    id,
    name: file.name,
    type,
    size: file.size,
    status: 'review',
    note: '',
    rows: [],
    textPreview: '',
    addedAt: new Date().toISOString(),
  }
  if (file.size > MAX_BYTES) {
    return { ...base, status: 'error', note: 'File is larger than 8 MB. Split the document or export a smaller version.' }
  }
  const ext = file.name.toLowerCase().split('.').pop() ?? ''
  if (!['csv', 'txt', 'json'].includes(ext)) {
    return {
      ...base,
      status: 'unsupported',
      note: 'This browser workspace can read CSV, TSV, TXT and JSON files. PDF, DOCX, XLSX and image extraction require a configured server-side document service; the file is listed for manual review and no values were invented.',
    }
  }
  try {
    const text = await file.text()
    let rows: Array<Record<string, string>> = []
    if (ext === 'json') {
      const parsed = JSON.parse(text)
      const arr = Array.isArray(parsed) ? parsed : [parsed]
      rows = arr.map((row) => Object.fromEntries(Object.entries(row as Record<string, unknown>).map(([k, v]) => [k, String(v)])))
    } else {
      const grid = parseDelimited(text)
      if (grid.length > 1) {
        const headers = grid[0]
        rows = grid.slice(1).map((cells) => Object.fromEntries(headers.map((h, i) => [h, cells[i] ?? ''])))
      }
    }
    return {
      ...base,
      rows,
      textPreview: text.slice(0, 700),
      note: rows.length
        ? `Read ${rows.length} row(s). Confirm each extracted value before it is used in calculations.`
        : 'File was read as text but no structured rows were detected. Review manually before entering values.',
    }
  } catch (error) {
    return { ...base, status: 'error', note: error instanceof Error ? error.message : 'The file could not be read.' }
  }
}

export function parseNumber(value: string | undefined): number | null {
  if (!value) return null
  const cleaned = value.replace(/[^\d.-]/g, '')
  if (!cleaned) return null
  const n = Number(cleaned)
  return Number.isFinite(n) ? n : null
}
