import { site } from '../site.config'
export const dynamic = 'force-static'
export default function sitemap() {
  return ['', '/demo', '/book', '/privacy', '/terms'].map((path) => ({ url: site.origin + path }))
}
