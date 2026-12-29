'use client'
import { useState } from 'react'
import Image from 'next/image'
import {
  ArrowUpRight,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Ellipsis,
  ChevronRight,
} from 'lucide-react'
import { services } from '../site.config'
const samples = [
  [
    'PPF',
    'Before the first chip.',
    'New car? Get a price for film on the panels that face the road.',
    'Full front',
    '2026 • Coupe',
    'Clear film applied over a headlight and silver hood',
  ],
  [
    'Wraps',
    'Same car. New color.',
    'Thinking about a color change? Choose how much of the car you want wrapped.',
    'Full color change',
    '2024 • Sedan',
    'Red satin vinyl wrapping a silver coupe',
  ],
  [
    'Coating',
    'Make wash day easier.',
    'Choose the surfaces you want coated and request a price for your car.',
    'Paint and wheels',
    '2025 • SUV',
    'Water beading on a glossy black hood',
  ],
]
export function Campaigns() {
  const [active, select] = useState(0)
  return (
    <div className="campaigns">
      <div role="group" aria-label="Campaign examples" className="switch">
        {samples.map(([label], i) => (
          <button key={label} aria-pressed={active === i} onClick={() => select(i)}>
            {label}
          </button>
        ))}
      </div>
      {samples.map(([label, headline, copy, pkg, vehicle, alt], i) => (
        <article className="campaign" hidden={i !== active} key={label}>
          <div className="feed">
            <div className="feedTop">
              <span>W</span>
              <div>
                <b>Sample ad</b>
                <small>Sponsored</small>
              </div>
              <Ellipsis aria-hidden />
            </div>
            <a
              href={'/demo?service=' + i}
              className="art"
              aria-label={'Try the ' + label + ' quote page'}
            >
              <Image width={1080} height={1350} src={'/ad' + i + '.webp'} alt={alt} />
              <span>
                Get quote <ChevronRight size={16} />
              </span>
            </a>
            <div className="reactions" aria-hidden>
              <Heart />
              <MessageCircle />
              <Send />
              <Bookmark />
            </div>
          </div>
          <div>
            <small>
              0{i + 1} / {services[i]}
            </small>
            <h3>{headline}</h3>
            <p>{copy}</p>
            <a className="btn primary" href={'/demo?service=' + i}>
              Try the demo <ArrowUpRight size={17} />
            </a>
            <dl className="receipt">
              <dt>Sample shop inquiry</dt>
              <div>
                <dt>Vehicle</dt>
                <dd>{vehicle}</dd>
              </div>
              <div>
                <dt>Package</dt>
                <dd>{pkg}</dd>
              </div>
              <div>
                <dt>Next step</dt>
                <dd>Call to confirm scope</dd>
              </div>
            </dl>
          </div>
        </article>
      ))}
    </div>
  )
}
