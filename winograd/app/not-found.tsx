import Link from 'next/link'
export const metadata = {
  title: 'Page not found | Winograd',
  description: 'Return to Winograd to explore shop marketing and book a call.',
}
export default function Missing() {
  return (
    <div className="shell inner">
      <h1>Page not found</h1>
      <Link href="/">Back to Winograd</Link>
    </div>
  )
}
