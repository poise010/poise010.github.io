'use client'
import { useEffect, useRef, useState } from 'react'
import { site, tel, services } from '../site.config'
import { Logo, Button } from './ui'
import { Menu, X, Phone, Play, Check, ArrowRight, Signal, Wifi, BatteryFull } from 'lucide-react'
import Image from 'next/image'
import Script from 'next/script'
import { validate, fields } from '../validate'
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}
function lead() {
  window.fbq?.('track', 'Lead')
  window.gtag?.('event', 'generate_lead')
}
export function Tracking() {
  const enabled = Boolean(
    (site.ga && /^G-[A-Z0-9]+$/.test(site.ga)) || (site.pixel && /^\d+$/.test(site.pixel)),
  )
  const [choice, setChoice] = useState('pending')
  const [editing, edit] = useState(false)
  const key = 'winograd-tracking-v1'
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      let saved = null
      try {
        saved = localStorage.getItem(key)
      } catch {}
      setChoice(
        (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
          ? 'no'
          : saved === 'yes' || saved === 'no'
            ? saved
            : 'ask',
      )
    })
    return () => cancelAnimationFrame(id)
  }, [])
  if (!enabled || choice === 'pending') return null
  function decide(next: string) {
    try {
      localStorage.setItem(key, next)
    } catch {}
    setChoice(next)
    edit(false)
    if (choice === 'yes' && next === 'no') window.location.reload()
  }
  return (
    <>
      <button className="preferences" onClick={() => edit(true)}>
        Cookie settings
      </button>
      {(editing || choice === 'ask') && (
        <aside className="consent" aria-label="Cookie settings">
          <p>
            Allow Google Analytics and Meta Pixel to measure visits, inquiries and bookings?{' '}
            <a href="/privacy">Privacy policy</a>
          </p>
          <button className="btn secondary" onClick={() => decide('no')}>
            Decline
          </button>
          <button className="btn secondary" onClick={() => decide('yes')}>
            Allow
          </button>
        </aside>
      )}
      {choice === 'yes' && <Analytics />}
    </>
  )
}
function Analytics() {
  return (
    <>
      {site.ga && /^G-[A-Z0-9]+$/.test(site.ga) && (
        <>
          <Script src={'https://www.googletagmanager.com/gtag/js?id=' + site.ga} />
          <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.ga}')`}</Script>
        </>
      )}
      {site.pixel && /^\d+$/.test(site.pixel) && (
        <Script id="meta">{`var f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)};f.queue=[];f.loaded=true;f.version='2.0';window._fbq=f;var s=document.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(s);f('init','${site.pixel}');f('track','PageView')`}</Script>
      )}
    </>
  )
}
export function Header() {
  const dialog = useRef<HTMLDialogElement>(null),
    [scroll, set] = useState(0),
    [open, toggle] = useState(false)
  useEffect(() => {
    function update() {
      set(
        (document.getElementById('hero')?.getBoundingClientRect().bottom ?? 1) < 0
          ? 2
          : window.scrollY > 10
            ? 1
            : 0,
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const links = (
    <nav>
      {['How it works', 'Demo', 'Pricing', 'FAQ'].map((x) => (
        <a key={x} href={'/#' + (x === 'How it works' ? 'process' : x.toLowerCase())}>
          {x}
        </a>
      ))}
    </nav>
  )
  const call = site.phone ? (
    <a className="call" href={tel}>
      <Phone size={16} />
      {site.phone}
    </a>
  ) : null
  return (
    <>
      <header className={scroll ? 'solid' : ''}>
        <div className="shell row">
          <Logo />
          {links}
          {call}
          <Button />
          <button
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => {
              dialog.current?.showModal()
              toggle(true)
            }}
          >
            <Menu />
          </button>
        </div>
      </header>
      <dialog
        aria-label="Navigation"
        ref={dialog}
        id="menu"
        onClose={() => toggle(false)}
        onClick={(e) => {
          if ((e.target as Element).closest('a,button')) dialog.current?.close()
        }}
      >
        <button aria-label="Close menu">
          <X />
        </button>
        {links}
        {call}
        <Button />
      </dialog>
      {scroll === 2 && (
        <aside className="dock">
          <Button variant="secondary" href={site.phone ? tel : '/#demo'}>
            {site.phone ? 'Call' : 'View work'}
          </Button>
          <Button />
        </aside>
      )}
    </>
  )
}
export function PhoneMockup() {
  const [service, set] = useState(0)
  return (
    <div className="device">
      <div className="status">
        9:41 <span />
        <Signal />
        <Wifi />
        <BatteryFull />
      </div>
      <div className="cover">
        <Image src="/studio.webp" fill alt="Silver coupe under detailing lights" />
        <b>
          <small>QUOTE DEMO</small>
        </b>
      </div>
      <div className="screen">
        <strong>Get a quote</strong>
        <small>Select a service</small>
        {services.map((s, i) => (
          <button key={s} aria-pressed={i === service} onClick={() => set(i)}>
            <Image src={'/' + i + '.webp'} width={44} height={36} alt="" />
            {s}
            <span>{i === service && <Check size={13} />}</span>
          </button>
        ))}
        <Button href={'/demo?service=' + service}>
          Continue <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  )
}
export function Video() {
  const [play, set] = useState(false)
  const id = site.loom?.match(/loom\.com\/(?:share|embed)\/([\w-]+)/)?.[1]
  if (play && id)
    return (
      <iframe
        className="video"
        src={'https://www.loom.com/embed/' + id + '?autoplay=1'}
        title="Quote walkthrough"
        allow="autoplay; fullscreen"
      />
    )
  const thumb = (
    <>
      <Image src="/studio.webp" alt="" fill />
      <span>
        <Play />
        {id ? 'Play walkthrough' : 'Try the quote page'}
      </span>
    </>
  )
  return id ? (
    <button className="video" onClick={() => set(true)}>
      {thumb}
    </button>
  ) : (
    <a className="video" href="/demo">
      {thumb}
    </a>
  )
}
export function Calendar() {
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const seen = new Set()
    function receive(e: MessageEvent) {
      if (
        e.origin !== 'https://calendly.com' ||
        e.source !== frame.current?.contentWindow ||
        e.data?.event !== 'calendly.event_scheduled'
      )
        return
      const key = e.data.payload?.event?.uri
      if (!seen.has(key)) {
        seen.add(key)
        lead()
      }
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [])
  const [host, set] = useState('')
  useEffect(() => {
    requestAnimationFrame(() => set(window.location.hostname))
  }, [])
  return site.calendly && host ? (
    <iframe
      ref={frame}
      title="Book with Winograd"
      className="calendar"
      src={
        site.calendly +
        (site.calendly.includes('?') ? '&' : '?') +
        'embed_domain=' +
        host +
        '&embed_type=Inline'
      }
    />
  ) : (
    <p>
      Tell us which installs you want to book. We’ll talk through your service area, current
      availability and budget.
    </p>
  )
}
export function Contact({ pricing = false }: { pricing?: boolean }) {
  const [state, set] = useState('')
  return state === 'sent' ? (
    <p role="status">Thanks. We received your request.</p>
  ) : (
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        const data = Object.fromEntries(new FormData(e.currentTarget))
        const error = validate(data)
        if (error) return set(error)
        set('Sending…')
        try {
          const r = await fetch(site.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...data, pricing }),
          })
          if (r.status === 503 && site.endpoint === '/api/contact' && !data.fax) {
            const body = new URLSearchParams({
              'form-name': 'shop-inquiry',
              request: pricing ? 'Pricing' : 'Callback',
            })
            for (const [key, value] of Object.entries(data)) body.set(key, String(value))
            const backup = await fetch('/__forms.html', { method: 'POST', body })
            if (!backup.ok || (await backup.text()).includes('name="shop-inquiry"')) throw Error()
          } else if (!r.ok || !(await r.json()).ok) throw Error()
          set('sent')
          lead()
        } catch {
          set('Could not send. Please email us.')
        }
      }}
    >
      {fields.map(([key, label, type, auto]) => (
        <label key={key}>
          {label}
          <input
            required={key !== 'website'}
            name={key}
            type={type}
            autoComplete={auto}
            maxLength={200}
          />
        </label>
      ))}
      <input
        className="trap"
        aria-label="Leave blank"
        tabIndex={-1}
        name="fax"
        autoComplete="off"
      />
      <button className="btn primary" disabled={state === 'Sending…'}>
        {pricing ? 'Request pricing' : 'Request a call'}
      </button>
      <div role="status">
        {state}
        {state.startsWith('Could') && <a href={'mailto:' + site.email}> {site.email}</a>}
      </div>
    </form>
  )
}
