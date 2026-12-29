import { animate } from 'motion/mini'

const ease: [number, number, number, number] = [0.2, 0.75, 0.22, 1]
const revealSelector = [
  '.winograd-section h2',
  '#problem .steps > div',
  '.campaigns',
  '#services .card',
  '#process .steps > div',
  '.promise .pair > div',
  '#pricing .card',
  '#faq details',
  '#start .actions',
  '.bars',
].join(', ')

export function startJourney() {
  const root = document.querySelector('main')
  if (!root || !window.IntersectionObserver || !Element.prototype.animate) return
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const active = new Map<Element, ReturnType<typeof animate>>()
  const nodes = (selector: string, parent: ParentNode = root) =>
    Array.from(parent.querySelectorAll<HTMLElement>(selector))
  const play = (node: HTMLElement, from: string, duration: number, delay = 0, initial = 0.12) => {
    if (motion.matches || node.matches(':focus-within')) return
    active.get(node)?.cancel()
    const animation = animate(
      node,
      {
        transform: [from, 'none'],
        opacity: [initial, 1],
      },
      { duration, delay, ease },
    )
    active.set(node, animation)
    animation.then(
      () => {
        if (active.get(node) === animation) active.delete(node)
      },
      () => {},
    )
  }
  const rise = (node: HTMLElement, distance: number, delay = 0) =>
    play(node, 'translateY(' + distance + 'px)', 0.39, delay)
  let keyboard = false
  const input = (event: Event) => {
    keyboard = event.type === 'keydown'
  }
  const onFocus = (event: Event) => {
    for (const [node, animation] of active)
      if (node.contains(event.target as Node)) animation.complete()
  }
  const observer = new IntersectionObserver(
    (entries) => {
      const rows = new Map<Element, number>()
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const node = entry.target as HTMLElement
        observer.unobserve(node)
        if (keyboard || motion.matches || entry.boundingClientRect.top < 60) continue
        if (node.classList.contains('bars')) {
          nodes('i', node).forEach((bar, i) => play(bar, 'scaleY(.05)', 0.38, 0.036 * i, 0.65))
          continue
        }
        const parent = node.parentElement!
        const index = rows.get(parent) ?? 0
        rows.set(parent, index + 1)
        const delay = Math.min(index, 2) * 0.058
        if (node.matches('#services .card')) {
          const photo = node.querySelector<HTMLElement>('img')
          if (photo) play(photo, 'scale(1.08)', 0.48, delay, 0.65)
        }
        rise(node, node.matches('details') ? 10 : 20, delay)
      }
    },
    { rootMargin: '0px 0px -4% 0px' },
  )
  const onTab = new MutationObserver((records) => {
    if (keyboard || motion.matches) return
    for (const record of records) {
      const panel = record.target as HTMLElement
      if (panel.hidden) continue
      const image = panel.querySelector<HTMLElement>('.art img')
      const info = panel.querySelector<HTMLElement>('.feed + div')
      if (image) play(image, 'scale(1.045)', 0.26, 0, 0.4)
      if (info) play(info, 'translateY(8px)', 0.24, 0, 0.3)
    }
  })
  const onDisclosure = (event: Event) => {
    const node = event.target
    if (keyboard || !(node instanceof HTMLDetailsElement) || !node.open) return
    const answer = node.querySelector('p')
    if (answer) play(answer, 'translateY(-6px)', 0.21)
  }
  const stop = () => {
    observer.disconnect()
    onTab.disconnect()
    for (const animation of active.values()) animation.cancel()
    active.clear()
  }
  const init = () => {
    stop()
    if (motion.matches) return
    if (scrollY < 8 && !location.hash) {
      const phone = root.querySelector<HTMLElement>('.handset')
      if (phone && phone.getBoundingClientRect().top < innerHeight)
        play(phone, 'translateY(18px) scale(.988)', 0.46, 0, 0.68)
    }
    for (const el of nodes(revealSelector)) observer.observe(el)
    for (const panel of nodes('.campaign'))
      onTab.observe(panel, { attributes: true, attributeFilter: ['hidden'] })
  }
  init()
  motion.addEventListener('change', init)
  document.addEventListener('keydown', input, true)
  document.addEventListener('pointerdown', input, true)
  root.addEventListener('toggle', onDisclosure, true)
  root.addEventListener('focusin', onFocus)
  return () => {
    stop()
    motion.removeEventListener('change', init)
    document.removeEventListener('keydown', input, true)
    document.removeEventListener('pointerdown', input, true)
    root.removeEventListener('toggle', onDisclosure, true)
    root.removeEventListener('focusin', onFocus)
  }
}
