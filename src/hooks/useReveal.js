import { useEffect, useRef, useState } from 'react'

/**
 * Returns [ref, isVisible].
 * Attach ref to the element you want to reveal on scroll.
 */
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -80px 0px', threshold: 0.1, ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

/**
 * CSS class helper for reveal-up animation.
 * Pass delay = 0 | 1 | 2 | 3 for stagger.
 */
export function revealClass(visible, delay = 0) {
  const delays = ['', 'transition-delay-[100ms]', 'transition-delay-[200ms]', 'transition-delay-[300ms]']
  return [
    'transition-all duration-700 ease-out',
    delays[delay] || '',
    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
  ].join(' ')
}
