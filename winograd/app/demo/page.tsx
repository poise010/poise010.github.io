import Quote from './quote'
export const metadata = {
  title: 'Sample quote | Winograd',
  description: 'Try a sample quote form for paint protection film, wraps and ceramic coating.',
  alternates: { canonical: '/demo' },
}
export default function Demo() {
  return (
    <div className="shell inner quote">
      <b>SAMPLE QUOTE / 01</b>
      <h1>Get a quote</h1>
      <p>Use sample details. Nothing is sent to a shop.</p>
      <Quote />
    </div>
  )
}
