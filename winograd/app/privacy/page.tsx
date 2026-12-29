import { site } from '../../site.config'
export const metadata = {
  title: 'Privacy | Winograd',
  description: 'How Winograd handles shop inquiries, scheduling and optional analytics.',
  alternates: { canonical: '/privacy' },
}
export default function Page() {
  return (
    <article className="shell inner policy">
      <h1>Privacy</h1>
      <h2>Shop inquiries</h2>
      <p>
        When you ask for pricing or a callback, we use your name, shop name, phone number, email and
        optional website to respond and prepare a proposal. Resend delivers inquiries by email. When
        email delivery is not configured, Netlify Forms stores your inquiry for us to review. We use
        technical data such as IP addresses to limit spam.
      </p>
      <h2>Demo and booking</h2>
      <p>
        The sample quote form runs in your browser. It does not send us your details or photos. The
        booking page loads Calendly, which processes scheduling details. Playing an embedded
        walkthrough loads Loom. These services may use their own cookies.
      </p>
      <h2>Optional tracking</h2>
      <p>
        With your permission, Google Analytics and Meta Pixel can measure visits, submitted
        inquiries and completed bookings using cookies and device identifiers. Where tracking is
        enabled, use Cookie settings to change your choice. We save your preference in this browser.
        You can remove existing cookies in your browser settings.
      </p>
      <h2>Your information</h2>
      <p>
        We retain inquiries for follow-up, service records and applicable recordkeeping obligations.
        Contact us to ask about access, corrections or deletion.
      </p>
      <p>
        <a href={'mailto:' + site.email}>Contact Winograd about privacy</a>
      </p>
    </article>
  )
}
