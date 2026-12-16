import { Fragment, useLayoutEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import '../styles/titles.css'

type Effect = 'keys' | 'window' | 'selection' | 'split' | 'branch' | 'focus' | 'signal' | 'terminal'

interface Props {
  as: 'h2' | 'h3'
  id?: string
  effect: Effect
  children: string
  dot?: boolean
}

export function SectionTitle({ as: Heading, id, effect, children, dot }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  const text = children + (dot ? '.' : '')
  const letters = effect === 'keys' || effect === 'signal' || effect === 'terminal'

  // Keep the observer independent of language and layout changes. A heading is
  // consumed only when it actually comes into view, including on deep links.
  useLayoutEffect(() => {
    const heading = ref.current
    if (!heading || !window.IntersectionObserver || !heading.getAnimations) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.32) return
        observer.disconnect()
        heading.dataset.phase = 'playing'
        const animations = heading.getAnimations({ subtree: true })
        Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
          delete heading.dataset.phase
        })
      },
      { threshold: 0.32, rootMargin: '-64px 0px -24px 0px' },
    )
    heading.dataset.phase = 'waiting'
    observer.observe(heading)
    return () => observer.disconnect()
  }, [])

  return (
    <Heading id={id} ref={ref} data-effect={effect} aria-label={text}>
      <span className="title-text" aria-hidden="true" data-copy={effect === 'split' ? text : undefined}>
        {letters ? (
          Array.from(text, (letter, index) => (
            <span
              key={index}
              className={letter === '.' ? 'glyph accent' : 'glyph'}
              style={{ '--i': index } as CSSProperties}
            >
              {letter}
            </span>
          ))
        ) : effect === 'selection' ? (
          text.split(' ').map((word, index) => (
            <Fragment key={index}>
              {index > 0 && ' '}
              <span className="selected-word" style={{ '--i': index } as CSSProperties}>
                {word}
              </span>
            </Fragment>
          ))
        ) : (
          <span className="title-line">
            {children}
            {dot && <span className="accent">.</span>}
          </span>
        )}
      </span>
    </Heading>
  )
}
