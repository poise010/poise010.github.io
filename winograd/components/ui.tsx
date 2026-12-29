import Link from 'next/link'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
type Props = { children: ReactNode; className?: string }
export function Container({ children, className = '' }: Props) {
  return <div className={'shell ' + className}>{children}</div>
}
export function Section({ id, children, className = '' }: Props & { id: string }) {
  return (
    <section id={id} className={'winograd-section ' + className}>
      <Container>{children}</Container>
    </section>
  )
}
export function Card({ children, className = '' }: Props) {
  return <div className={'card ' + className}>{children}</div>
}
export function Badge({ children }: Props) {
  return <span className="badge">{children}</span>
}
export function Button({
  href = '/book',
  variant = 'primary',
  children,
}: {
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  children?: ReactNode
}) {
  return (
    <a className={'btn ' + variant} href={href}>
      {children || (
        <>
          Book a call <ArrowUpRight size={18} />
        </>
      )}
    </a>
  )
}
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <strong className="stat">{value}</strong> {label}
    </div>
  )
}
export function Logo() {
  return (
    <Link className="logo" href="/">
      <svg aria-hidden width="42" height="32" viewBox="0 0 46 32">
        <path
          fill="currentColor"
          d="M0 3h9l4 16L21 3h7L14 30H7zm18 27L32 3h5l-3 15 8-15h4L32 30h-8l3-13-6 13z"
        />
      </svg>
      Winograd
    </Link>
  )
}
export function Accordion({ items }: { items: string[][] }) {
  return (
    <div>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronDown aria-hidden />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}
