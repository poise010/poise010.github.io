'use client'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { services } from '../../site.config'
const coverage = [
  ['Partial front', 'Full front', 'Full body'],
  ['Roof', 'Chrome delete', 'Full color change'],
  ['Paint only', 'Paint and wheels', 'Paint, wheels and glass'],
]
export default function Quote() {
  const [service, set] = useState(0),
    [sent, done] = useState<string[]>([])
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get('service'))
    if (services[n]) requestAnimationFrame(() => set(n))
  }, [])
  if (sent.length)
    return (
      <div role="status">
        <h2>Sample request complete.</h2>
        <p>Here’s what a shop would see. No information was sent.</p>
        <dl className="receipt">
          {sent.map((value, i) => (
            <div key={i}>
              <dt>{['Vehicle', 'Service', 'Package', 'Driver', 'Callback'][i]}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <button className="btn secondary" onClick={() => done([])}>
          Try again
        </button>
      </div>
    )
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        done([
          ['year', 'Make', 'Model'].map((k) => String(f.get(k))).join(' '),
          services[service],
          String(f.get('package')),
          String(f.get('Name')),
          String(f.get('phone')),
        ])
        window.scrollTo(0, 0)
      }}
    >
      <fieldset>
        <legend>Choose a service</legend>
        <div className="gallery">
          {services.map((s, i) => (
            <button aria-pressed={service === i} type="button" key={s} onClick={() => set(i)}>
              <Image
                width={220}
                height={160}
                alt={
                  [
                    'Protective film installation',
                    'Red wrapped sports car',
                    'Water on coated paint',
                  ][i]
                }
                src={'/' + i + '.webp'}
              />
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <label>
        Package
        <select name="package" key={service}>
          {coverage[service].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Year
        <input required name="year" type="number" min="1900" max={new Date().getFullYear() + 1} />
      </label>
      {['Make', 'Model', 'Name'].map((x) => (
        <label key={x}>
          {x}
          <input name={x} pattern=".*\S.*" required />
        </label>
      ))}
      <label>
        Phone
        <input name="phone" type="tel" required pattern="(?=(?:\D*\d){7,15}\D*$)[0-9 +.\(\)\-]+" />
      </label>
      <label>
        Vehicle photo (optional)
        <input type="file" accept="image/*" />
      </label>
      <button className="btn primary">Request sample quote</button>
    </form>
  )
}
