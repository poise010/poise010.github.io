'use client'
import { useEffect } from 'react'

import { startJourney } from './journey'
export function Depth() {
  useEffect(startJourney, [])
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const road = document.querySelector<HTMLElement>('.road')
    const detail = document.querySelector<HTMLElement>('.pic0 img')
    if (!road || !detail) return
    let frame = 0
    const draw = () => {
      frame = 0
      const mobile = innerWidth <= 740
      const limit = mobile ? 36 : 148
      const depth = Math.max(0, Math.min(limit, scrollY * (mobile ? 0.09 : 0.22)))
      const rect = detail.parentElement!.getBoundingClientRect()
      const progress = Math.min(
        1,
        Math.max(0, (innerHeight - rect.top) / (innerHeight + rect.height)),
      )
      road.style.transform = 'translate3d(0,' + depth + 'px,0)'
      detail.style.transform = 'translate3d(0,' + (progress - 0.5) * 10 + '%,0)'
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function stop() {
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      cancelAnimationFrame(frame)
      frame = 0
    }
    function sync() {
      stop()
      if (query.matches) {
        road!.style.transform = ''
        detail!.style.transform = ''
        return
      }
      queue()
      window.addEventListener('scroll', queue, { passive: true })
      window.addEventListener('resize', queue)
    }
    sync()
    query.addEventListener('change', sync)
    return () => {
      stop()
      query.removeEventListener('change', sync)
    }
  }, [])
  return null
}
