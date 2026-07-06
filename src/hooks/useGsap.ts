import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function useGsapFadeIn<T extends HTMLElement>(deps: unknown[] = []) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

export function useGsapStagger(deps: unknown[] = [], childSelector = ':scope > *') {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const children = container.querySelectorAll(childSelector)
    if (children.length === 0) return

    gsap.fromTo(
      children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.07, ease: 'power2.out' }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

export function useGsapCountUp(
  value: number,
  duration = 0.8,
  deps: unknown[] = []
) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const obj = { val: 0 }
    gsap.to(obj, {
      val: value,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = Math.round(obj.val).toLocaleString('fr-FR')
      },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, ...deps])

  return ref
}

export function animateModalIn(overlay: HTMLElement, panel: HTMLElement) {
  const tl = gsap.timeline()
  tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power2.out' })
  tl.fromTo(
    panel,
    { opacity: 0, scale: 0.96, y: 12 },
    { opacity: 1, scale: 1, y: 0, duration: 0.25, ease: 'power2.out' },
    '-=0.1'
  )
  return tl
}

export function animateModalOut(overlay: HTMLElement, panel: HTMLElement, onComplete?: () => void) {
  const tl = gsap.timeline({ onComplete })
  tl.to(panel, { opacity: 0, scale: 0.96, y: 8, duration: 0.2, ease: 'power2.in' })
  tl.to(overlay, { opacity: 0, duration: 0.15, ease: 'power2.in' }, '-=0.1')
  return tl
}
