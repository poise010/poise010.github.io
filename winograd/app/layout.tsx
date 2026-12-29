import localFont from 'next/font/local'
import { site, tel } from '../site.config'
import { Tracking, Header } from '../components/live'
import { Logo } from '../components/ui'
import './style.css'
const body = localFont({
  src: '../node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf',
  variable: '--body',
})
const display = localFont({
  src: './display.ttf',
  variable: '--display',
  weight: '200 800',
})
export const metadata = {
  metadataBase: new URL(site.origin),
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: site.title,
    description: site.description,
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
}
function Footer() {
  return (
    <footer>
      <div className="shell">
        <Logo />
        <a href={'mailto:' + site.email}>{site.email}</a>
        {site.phone ? <a href={tel}>{site.phone}</a> : null}
        {site.location ? <span>{site.location}</span> : null}
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <small>
          © {new Date().getFullYear()} {site.copyright}
        </small>
      </div>
    </footer>
  )
}
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={body.variable + ' ' + display.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Tracking />
      </body>
    </html>
  )
}
