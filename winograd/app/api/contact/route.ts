import { fields, validate } from '../../../validate'
import { site } from '../../../site.config'
// Best effort per warm Netlify instance. Keep the cache bounded.
const recent = new Map<string, { count: number; until: number }>()
function limited(req: Request) {
  const ip = req.headers.get('x-nf-client-connection-ip')
  if (!ip) return false
  const now = Date.now()
  const entry = recent.get(ip)
  if (entry && entry.until > now) return ++entry.count > 5
  if (recent.size >= 4096) recent.delete(recent.keys().next().value!)
  recent.set(ip, { count: 1, until: now + 60000 })
  return false
}
export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status })
  if (!req.headers.get('content-type')?.startsWith('application/json')) return fail(415)
  if (Number(req.headers.get('content-length')) > 5000) return fail(413)
  if (limited(req)) return fail(429)
  const raw = await req.text()
  if (raw.length > 5000) return fail(413)
  let data
  try {
    data = JSON.parse(raw)
  } catch {
    return fail(400)
  }
  if (!data || data.fax || validate(data)) return fail(400)
  const { RESEND_API_KEY, RESEND_FROM } = process.env
  if (!RESEND_API_KEY || !RESEND_FROM) return fail(503)
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: RESEND_FROM,
        to: [site.email],
        reply_to: data.email,
        subject:
          data.pricing === true ? 'Pricing inquiry from Winograd' : 'Winograd callback request',
        text: fields.map(([k, l]) => l + ': ' + data[k]).join('\n'),
      }),
    })
    return res.ok ? Response.json({ ok: true }) : fail(502)
  } catch {
    return fail(502)
  }
}
