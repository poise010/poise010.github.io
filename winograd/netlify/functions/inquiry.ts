import { POST } from '../../app/api/contact/route'

export default async function inquiry(request: Request) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } })
  return POST(request)
}

export const config = { path: '/api/contact' }
