/**
 * Inquiry transport.
 *
 * DEMO MODE (default): nothing is transmitted, stored or logged. The promise
 * resolves locally after a short delay with a locally generated reference.
 *
 * LIVE MODE: set VITE_INQUIRY_ENDPOINT at build time to a secure HTTPS endpoint
 * you control (e.g. a serverless function or form service that validates input
 * server-side, applies spam protection and stores data per your privacy policy).
 * The payload is POSTed as JSON.
 */
export type InquiryKind = 'project' | 'general'

export interface InquiryPayload {
  kind: InquiryKind
  submittedAt: string
  fields: Record<string, string | string[]>
}

export interface InquiryResult {
  ok: boolean
  demo: boolean
  reference: string
  error?: string
}

const ENDPOINT = (import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined)?.trim()

export const DEMO_MODE = !ENDPOINT

const makeReference = (kind: InquiryKind) => {
  const d = new Date()
  const stamp = `${d.getFullYear().toString().slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `VG-${kind === 'project' ? 'PRJ' : 'GEN'}-${stamp}-${rand}`
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  if (DEMO_MODE) {
    await new Promise((r) => setTimeout(r, 1100))
    return { ok: true, demo: true, reference: makeReference(payload.kind) }
  }
  try {
    const res = await fetch(ENDPOINT!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error(`Request failed (${res.status})`)
    const data = (await res.json().catch(() => ({}))) as { reference?: string }
    return { ok: true, demo: false, reference: data.reference ?? makeReference(payload.kind) }
  } catch (e) {
    return { ok: false, demo: false, reference: '', error: e instanceof Error ? e.message : 'Unknown error' }
  }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_RE = /^[+()\d\s.-]{7,20}$/
