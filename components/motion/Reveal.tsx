'use client'

import { useRef, type ElementType, type HTMLAttributes, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { motionConfig, type MotionLevel } from '@/lib/motion-config'

interface RevealProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Absent quand le contenu vient de dangerouslySetInnerHTML. */
  children?: ReactNode
  as?: ElementType
  delay?: number
  level?: MotionLevel
  durationBase?: number
  ease?: string
}

/** Fades and lifts its content into view once, on scroll. Content stays visible without motion or without JS. */
export function Reveal({ children, as: Tag = 'div', delay = 0, level = 'subtle', durationBase = 0.8, ease, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      // Retour à la position de lecture après un changement de langue : ce qui est à l’écran reste affiché.
      if (document.documentElement.dataset.restored !== undefined && el.getBoundingClientRect().top < window.innerHeight) return
      const cfg = motionConfig(level, durationBase, ease)
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          el,
          { opacity: 0, y: cfg.y },
          {
            opacity: 1,
            y: 0,
            duration: cfg.duration,
            ease: cfg.ease,
            delay,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        )
      })
      return () => media.revert()
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  )
}
