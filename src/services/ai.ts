/**
 * AI integration boundary.
 *
 * The client never reads an API key. Configure VITE_ANALYST_ENDPOINT to a
 * server-side endpoint that forwards requests to Gemini and returns validated
 * JSON. When it is not configured, Structrar uses the deterministic local
 * analyst in lib/analysis.ts and says so explicitly.
 */
const configuredEndpoint = (import.meta.env.VITE_ANALYST_ENDPOINT as string | undefined)?.trim()
const ENDPOINT = configuredEndpoint || (import.meta.env.PROD ? '/api/analyst' : undefined)

export interface AnalystRequest {
  question: string
  project: unknown
  records: unknown
}

export interface AnalystResponse {
  text: string
  evidence: string[]
  status: 'answer' | 'insufficient'
  model?: string
}

export function isRemoteAnalystConfigured(): boolean {
  return Boolean(ENDPOINT)
}

export async function askAnalyst(request: AnalystRequest): Promise<AnalystResponse> {
  if (!ENDPOINT) throw new Error('No configured analyst endpoint')
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  if (!response.ok) {
    let message = `Analyst service returned ${response.status}`
    try {
      const data = (await response.json()) as { error?: unknown }
      if (typeof data.error === 'string' && data.error.trim()) message = data.error
    } catch {
      // Keep the status-based message when the error body is not JSON.
    }
    throw new Error(message)
  }
  const data = (await response.json()) as AnalystResponse
  if (typeof data.text !== 'string' || !Array.isArray(data.evidence) || (data.status !== 'answer' && data.status !== 'insufficient')) {
    throw new Error('Analyst service returned an invalid response')
  }
  return data
}
