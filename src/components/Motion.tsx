import { useEffect, useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animatePreloader } from './preloader'

gsap.registerPlugin(ScrollTrigger)

function observeHeroTitle(root: HTMLElement, isIntroPlaying: () => boolean) {
  const title = root.querySelector<HTMLElement>('#hero-title')
  const fill = title?.querySelector<HTMLElement>('.hero-name--fill')
  if (
    !title || !fill ||
    !CSS.supports('-webkit-text-stroke', '1px currentColor') ||
    !CSS.supports('clip-path', 'inset(0 100% 0 0)')
  ) return

  const minimumVisible = .45
  let visible = false
  let ready = true
  let animation: gsap.core.Tween | undefined

  const clearFill = () => {
    title.removeAttribute('data-filling')
    fill.style.removeProperty('clip-path')
  }

  const playIfVisible = () => {
    if (!visible || !ready || isIntroPlaying()) return

    ready = false
    gsap.set(title, { attr: { 'data-filling': 'true' } })
    gsap.set(fill, { clipPath: 'inset(0 100% 0 0)' })
    animation = gsap.to(fill, {
      clipPath: 'inset(0 0% 0 0)', delay: .18, duration: 1.12, ease: 'power2.inOut',
      onComplete: clearFill,
    })
  }

  const headerHeight = root.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= minimumVisible
    if (!entry.isIntersecting) {
      animation?.kill()
      clearFill()
      ready = true
    }
    playIfVisible()
  }, { rootMargin: `-${headerHeight}px 0px 0px 0px`, threshold: [0, minimumVisible] })
  observer.observe(title)

  return {
    playIfVisible,
    dispose() {
      observer.disconnect()
      ready = false
      animation?.kill()
      clearFill()
    },
  }
}

function animateSectionEdges(root: HTMLElement) {
  for (const tear of root.querySelectorAll<SVGGElement>('.section-tear')) {
    gsap.timeline({
      scrollTrigger: { trigger: tear.ownerSVGElement, start: 'top bottom', end: 'top 32%', scrub: .4 },
    })
      .to(tear, { attr: { transform: 'scale(1 1.08)' }, duration: .5, ease: 'sine.inOut' })
      .to(tear, { attr: { transform: 'scale(1 1)' }, duration: .5, ease: 'sine.inOut' })
  }
}

function animateResumeCircuit(root: HTMLElement) {
  for (const milestone of root.querySelectorAll('.timeline > li')) {
    gsap.fromTo(milestone, { '--trace-progress': 0 }, {
      '--trace-progress': 1,
      ease: 'none',
      scrollTrigger: { trigger: milestone, start: 'top+=28 60%', end: 'bottom+=28 60%', scrub: true },
    })
  }
}

function animateSectionHandoffs(root: HTMLElement) {
  const work = root.querySelector('.work')
  if (work) {
    gsap.fromTo(work, { '--work-grid-strength': .24, '--work-grid-offset': '14px', '--edge-light': 1 }, {
      '--work-grid-strength': 1, '--work-grid-offset': '0px', '--edge-light': 0, ease: 'sine.inOut',
      scrollTrigger: { trigger: work, start: 'top bottom', end: 'top 34%', scrub: .24 },
    })
  }

  const about = root.querySelector('.about')
  if (about) {
    gsap.fromTo(about, { '--edge-shadow-y': '9px', '--edge-shadow-blur': '7px', '--edge-shadow-strength': '49%' }, {
      '--edge-shadow-y': '2px', '--edge-shadow-blur': '2px', '--edge-shadow-strength': '32%', ease: 'none',
      scrollTrigger: { trigger: about, start: 'top bottom', end: 'top 44%', scrub: .22 },
    })
  }

  const contact = root.querySelector('.contact')
  const endpoint = root.querySelector('.resume-end')
  if (contact && endpoint) {
    gsap.timeline({
      scrollTrigger: { trigger: contact, start: 'top 96%', end: 'clamp(top 46%)', scrub: .22 },
    })
      .to(endpoint, { '--end-signal': 1, duration: .45, ease: 'none' })
      .fromTo(contact, { '--edge-light': .95 }, { '--edge-light': 0, duration: .7, ease: 'none' }, '<.18')
  }
}

function connectResumeTitle(root: HTMLElement) {
  const svg = root.querySelector('.resume-connector')
  const path = svg?.querySelector('path')
  const title = root.querySelector('#resume-title')
  const layout = root.querySelector('.resume-layout')
  const first = root.querySelector<HTMLElement>('#experiencia .timeline > li:first-child')
  if (!svg || !path || !title || !layout || !first) return

  const drawConnector = () => {
    const origin = svg.getBoundingClientRect()
    const heading = title.getBoundingClientRect()
    const milestone = first.getBoundingClientRect()
    const trace = getComputedStyle(first, '::before')
    const startX = heading.left - origin.left + 30
    const startY = heading.bottom - origin.top + 6
    const elbowY = layout.getBoundingClientRect().top - origin.top
    const endX = milestone.left - origin.left + parseFloat(trace.left) + .5
    const endY = milestone.top - origin.top + first.clientTop + parseFloat(trace.top)
    const gutterX = endX - 11
    path.setAttribute('d', `M${startX} ${startY}V${elbowY}H${gutterX}V${endY}H${endX}`)
  }

  gsap.to(path, {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: title, start: 'top 85%', endTrigger: first, end: 'top 59%', scrub: .22,
      onRefresh: drawConnector,
    },
  })
}

export function usePortfolioMotion(scope: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const initialSection = document.getElementById(location.hash.slice(1))
    if (initialSection && scrollY === 0) initialSection.scrollIntoView({ behavior: 'instant' })

    const title = observeHeroTitle(root, () => document.documentElement.hasAttribute('data-preloading'))
    const playTitle = () => queueMicrotask(() => title?.playIfVisible())
    document.addEventListener('portfolio:preloaded', playTitle, { once: true })
    const disposePreloader = animatePreloader(root)

    const sectionTitles = gsap.matchMedia(root)
    sectionTitles.add('(prefers-reduced-motion: no-preference)', () => {
      animateSectionHandoffs(root)
      for (const track of root.querySelectorAll('.edge-wires, .board')) {
        gsap.fromTo(track, {'--power':0}, {'--power':1,ease:'none',scrollTrigger:{
          trigger:track,start:'top 96%',end:'top 48%',scrub:.2,
        }})
      }
      for (const caption of root.querySelectorAll('.shell > .eyebrow, .hero-tagline')) {
        gsap.fromTo(caption, {clipPath:'inset(0 100% 0 0)'}, {
          clipPath:'inset(0 0% 0 0)', duration:.7, ease:'steps(18)',
          scrollTrigger:{trigger:caption,start:'top 94%',once:true},
        })
      }
      connectResumeTitle(root)
      for (const heading of root.querySelectorAll('[data-title-reveal]')) {
        const isProjects = heading.id === 'work-title'
        gsap.fromTo(heading,
          {
            clipPath: isProjects ? 'inset(-.12em 100% -.16em -.16em)' : 'inset(-.12em -.16em 100% -.16em)',
            opacity: .35,
          },
          {
            clipPath: 'inset(-.12em -.16em -.16em -.16em)',
            opacity: 1,
            delay: isProjects ? .08 : 0,
            duration: isProjects ? .8 : .68,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: { trigger: heading, start: 'top 97%', once: true },
          },
        )
      }
    })

    const motion = gsap.context(() => {
      animateSectionEdges(root)
      animateResumeCircuit(root)
      const header = root.querySelector('.site-header')
      if (header) {
        gsap.to(header, {
          '--reading-progress': 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: true },
        })
      }
      const contactLine = root.querySelector('.contact .email-line')
      if (contactLine) {
        gsap.to(contactLine, {
          '--contact-trace': 1, delay: .12, duration: .83, ease: 'power2.out',
          scrollTrigger: { trigger: contactLine, start: 'top 93%', once: true },
        })
      }
      for (const item of root.querySelectorAll('[data-reveal]')) {
        if (item.getBoundingClientRect().top <= innerHeight) continue
        gsap.from(item, {
          y: 12, opacity: .75, delay: item.matches('.about-copy') ? .14 : 0,
          duration: .45, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: item, start: 'top 93%', once: true },
        })
      }
      gsap.to(root.querySelector('.orbits-float'), {
        y: 22, ease: 'none',
        scrollTrigger: { trigger: root.querySelector('.hero'), start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    const main = root.querySelector('main')
    const layout = new ResizeObserver(() => ScrollTrigger.refresh(true))
    if (main) layout.observe(main)

    return () => {
      layout.disconnect()
      document.removeEventListener('portfolio:preloaded', playTitle)
      disposePreloader?.()
      title?.dispose()
      motion.revert()
      sectionTitles.revert()
    }
  }, [scope])
}

export function usePointerEffects(scope: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = scope.current
    const pointer = matchMedia('(hover: hover) and (pointer: fine)')
    if (!root) return
    let active: HTMLElement | null = null

    function reset() {
      active?.style.removeProperty('--shift-x')
      active?.style.removeProperty('--shift-y')
      active = null
    }

    function move(event: PointerEvent) {
      if (!pointer.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) return
      const target = event.target.closest('.orbit-visual')?.closest<HTMLElement>('.orbit-panel') ?? null
      if (target !== active) {
        reset()
        active = target
      }
      if (target) {
        const bounds = target.getBoundingClientRect()
        const x = (event.clientX - bounds.left) / bounds.width - .5
        const y = (event.clientY - bounds.top) / bounds.height - .5
        target.style.setProperty('--shift-x', `${x * 14}px`)
        target.style.setProperty('--shift-y', `${y * 14}px`)
      }
    }

    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', reset)
    root.addEventListener('click', reset)
    pointer.addEventListener('change', reset)
    return () => {
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', reset)
      root.removeEventListener('click', reset)
      pointer.removeEventListener('change', reset)
      reset()
    }
  }, [scope])
}
