'use client'

import { useRef, type ElementType, type HTMLAttributes } from 'react'
import { gsap, SplitText as GsapSplitText, useGSAP } from '@/lib/gsap'
import { motionConfig, type MotionLevel } from '@/lib/motion-config'

interface SplitTextProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  text: string
  as?: ElementType
  level?: MotionLevel
  durationBase?: number
  ease?: string
}

/** Reveals a heading word by word on scroll. The plain text stays in the DOM, so it reads the same without motion. */
export function SplitText({ text, as: Tag = 'h2', level = 'subtle', durationBase = 0.8, ease, ...rest }: SplitTextProps) {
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
        GsapSplitText.create(el, {
          type: 'words',
          autoSplit: true,
          onSplit: (self: { words: Element[] }) =>
            gsap.from(self.words, {
              opacity: 0,
              y: cfg.y,
              duration: cfg.duration,
              ease: cfg.ease,
              stagger: cfg.stagger,
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            }),
        })
      })
      return () => media.revert()
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} {...rest}>
      {text}
    </Tag>
  )
}
