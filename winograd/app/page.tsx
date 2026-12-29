import { Depth } from '../components/depth'
import Image from 'next/image'
import {
  ArrowRight,
  MousePointer2,
  Target,
  PanelsTopLeft,
  MessageSquareText,
  ChartNoAxesCombined,
  ShieldCheck,
  Check,
  Phone,
} from 'lucide-react'
import { Button, Badge, Card, Stat, Section, Container, Accordion } from '../components/ui'
import { Contact, PhoneMockup, Video } from '../components/live'
import { site, tel } from '../site.config'
import { Campaigns } from '../components/campaigns'
function Hero() {
  return (
    <section id="hero">
      <div className="road">
        <Image src="/front.webp" alt="" priority fill sizes="100vw" />
      </div>
      <Container className="hero-grid">
        <div className="pitch">
          <Badge>For PPF, wrap &amp; ceramic coating shops</Badge>
          <h1>
            We guarantee more
            <br />
            quote requests from
            <br />
            <em>local car owners.</em>
          </h1>
          <p>
            We build your quote page and run your Instagram and Facebook ads. We guarantee 15
            qualified quote requests in your first 30 days.
          </p>
          <div className="actions">
            <Button>
              Book a 30-min call <ArrowRight size={16} />
            </Button>
            <Button variant="secondary" href="#demo">
              See a live demo
            </Button>
          </div>
          <a className="conditions" href="#guarantee">
            See guarantee requirements ↓
          </a>
        </div>
        <div className="handset">
          <PhoneMockup />
        </div>
      </Container>
    </section>
  )
}

function Audience() {
  return (
    <Section id="problem">
      <Badge>The problem</Badge>
      <h2>Great work. Too few quote requests.</h2>
      <div className="steps">
        {[
          [
            'The ad leads to a dead end',
            'NYC drivers who tap a wrap or PPF ad still have to hunt for a price if they land in DMs or on a homepage.',
          ],
          [
            'The form slows them down',
            'A driver on a phone should be able to choose a service and share vehicle details in one visit.',
          ],
          [
            'Bookings are hard to trace',
            'Without conversion tracking, you can see clicks but miss which ads led to real quote requests.',
          ],
        ].map(([title, copy], i) => (
          <div key={title}>
            <b>0{i + 1}</b>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
const features = [
  [
    PanelsTopLeft,
    'Custom quote page',
    'Your installs, reviews and a mobile quote form designed to take 60 seconds.',
  ],
  [
    Target,
    'Local Meta ads',
    'Instagram and Facebook ads built from your own installs and shown to drivers near your shop.',
  ],
  [
    MousePointer2,
    'Pixel and tracking',
    'Track submitted quotes from day one so Meta can optimize for people who request pricing.',
  ],
  [
    MessageSquareText,
    'Instant lead alerts',
    'Get the vehicle and service by text and email within seconds of each request.',
  ],
  [
    ChartNoAxesCombined,
    'Weekly report',
    'One message with spend, quote requests, cost per request and your best ads.',
  ],
] as const
function FeatureImage({ index }: { index: number }) {
  return (
    <div className={'featurepic pic' + index} aria-hidden>
      <Image
        src={['/studio.webp', '/1.webp', '/2.webp', '/0.webp', '/front.webp'][index]}
        alt=""
        fill
        sizes="(max-width:740px) 90vw, 40vw"
      />
      {
        [
          <div key="quote">
            <small>01 / VEHICLE</small>
            <strong>What do you drive?</strong>
            <span>Year　 Make　 Model</span>
          </div>,
          <div key="ad">
            <small>SPONSORED</small>
            <strong>Make it yours.</strong>
            <span>Get quote ↗</span>
          </div>,
          <div key="pixel">
            <small>EVENT RECEIVED</small>
            <strong>Quote submitted</strong>
            <span>● Meta Pixel</span>
          </div>,
          <div key="alert">
            <small>NEW REQUEST　 NOW</small>
            <strong>Full front PPF</strong>
            <span>2026 Coupe · View details</span>
          </div>,
          <div key="report">
            <small>WEEKLY REPORT</small>
            <strong>Quote requests</strong>
            <div className="bars">
              {[32, 58, 43, 74, 60, 90, 83].map((n, i) => (
                <i key={i} style={{ height: n + '%' }} />
              ))}
            </div>
          </div>,
        ][index]
      }
    </div>
  )
}
function Services() {
  return (
    <Section id="services">
      <Badge>What you get</Badge>
      <h2>From first click to quote.</h2>
      <div className="features">
        {features.map(([Icon, title, copy], index) => (
          <Card key={title}>
            <FeatureImage index={index} />
            <Icon />
            <h3>{title}</h3>
            <p>{copy}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
function Process() {
  return (
    <Section id="process">
      <Badge>How it works</Badge>
      <h2>Three steps to launch.</h2>
      <div className="steps">
        {[
          [
            'Pick the work',
            'Tell us which jobs you want, where you work and how many cars you can take.',
          ],
          [
            'Build and launch',
            'We turn shop footage into ads and build a matching quote page for each offer.',
          ],
          [
            'Review the jobs',
            'Tell us which requests became installs. We adjust targeting and creative to match.',
          ],
        ].map(([title, text], i) => (
          <div key={title}>
            <b>0{i + 1}</b>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Demo() {
  return (
    <Section id="demo">
      <Badge>Interactive demo</Badge>
      <h2>See exactly what your customers will see.</h2>
      <p>Choose a service. Tap the ad to request a sample quote.</p>
      <Campaigns />
      {site.loom ? (
        <div className="walkthrough">
          <Video />
        </div>
      ) : null}
    </Section>
  )
}
function Checks({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((x) => (
        <li key={x}>
          <Check size={18} />
          {x}
        </li>
      ))}
    </ul>
  )
}
function Guarantee() {
  return (
    <Section id="guarantee">
      <Card className="promise">
        <ShieldCheck />
        <Badge>Our guarantee</Badge>
        <h2>{site.guarantee}</h2>
        <p>
          If you don’t get 15 in your first 30 days, we keep working with no agency fee until you
          do.
        </p>
        <div className="pair">
          <div>
            <h3>What counts</h3>
            <Checks
              items={[
                'A local car owner in your service area',
                'A real name and phone number or email',
                'Interest in PPF, a wrap or ceramic coating',
              ]}
            />
          </div>
          <div>
            <h3>What we need from you</h3>
            <Checks
              items={[
                'At least $1,200 a month in ad spend',
                'Fast replies during business hours',
                '10 to 15 photos or videos of your work',
              ]}
            />
          </div>
        </div>
      </Card>
    </Section>
  )
}
function Pricing() {
  return (
    <Section id="pricing">
      <div className="pair">
        <div>
          <Badge>Pricing</Badge>
          <h2>Get pricing for your shop.</h2>
          <p>
            Tell us where to reach you. We’ll discuss your services and capacity, then send a
            proposal with our agency fee.
          </p>
          <Checks
            items={[
              'Custom quote page and tracking',
              'Local ad creative and management',
              'Instant alerts and weekly reporting',
            ]}
          />
          <Stat
            value="$1,200"
            label="minimum monthly ad spend for the guarantee. Agency fee separate."
          />
        </div>
        <Card>
          <h3>Request a proposal</h3>
          <Contact pricing />
        </Card>
      </div>
    </Section>
  )
}
function FAQ() {
  return (
    <Section id="faq">
      <Badge>FAQ</Badge>
      <h2>Frequently asked questions.</h2>
      <Accordion
        items={[
          [
            'Do I need a new website?',
            'No. Your ads can send drivers directly to a dedicated mobile quote page.',
          ],
          [
            'What counts as a qualified request?',
            'A local car owner in your service area must share a real name and phone number or email and ask about PPF, wraps or ceramic coating.',
          ],
          [
            'What if we get fewer than 15 requests?',
            'If you meet the requirements, we continue without an agency fee until you reach 15. Ad spend stays separate.',
          ],
          [
            'What should I prepare?',
            'Plan for at least $1,200 in monthly ad spend for the guarantee. Have 10 to 15 photos or videos of your installs ready and reply quickly during business hours.',
          ],
          [
            'Who closes the sale?',
            'Your team gets a text and email with the request. You confirm the details, set the price and book the install.',
          ],
          [
            'How do I know which ads work?',
            'Each week you get spend, quote requests, cost per request and a look at the strongest ads.',
          ],
        ]}
      />
    </Section>
  )
}
function FinalCTA() {
  return (
    <Section id="start">
      <h2>Want to see what we’d build for your shop?</h2>
      <div className="actions">
        <Button />
        <Button variant="ghost" href={tel}>
          <Phone size={16} />
          or call {site.phone}
        </Button>
      </div>
    </Section>
  )
}
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'Winograd',
            url: site.origin,
            telephone: site.phone || undefined,
            email: site.email,
            address: site.location || undefined,
            image: site.origin + '/og.png',
          }).replace(/</g, '\\u003c'),
        }}
      />
      <Depth />
      <Hero />
      <Audience />
      <Demo />
      <Services />
      <Process />
      <Guarantee />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  )
}
