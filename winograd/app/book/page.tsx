import { site } from '../../site.config'
import { Calendar, Contact } from '../../components/live'
export const metadata = {
  title: 'Book a call | Winograd',
  description: 'Schedule a 30-minute call about Meta ads and quote pages for your shop.',
  alternates: { canonical: '/book' },
}
export default function Book() {
  return (
    <div className="shell inner">
      <h1>Book a 30-minute call</h1>
      <p>
        <a href={site.calendly}>Open Calendly directly ↗</a>
      </p>
      <Calendar />
      <h2>Your shop details</h2>
      <Contact />
    </div>
  )
}
