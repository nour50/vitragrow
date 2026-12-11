import type { RefObject } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useGsap } from './useGsap'

/**
 * Declarative scroll animations for a page. Elements opt in with attributes:
 *   data-reveal              fade + rise when entering the viewport
 *   data-reveal-lines        children `.line-mask > span` slide up in sequence
 *   data-mask                image frame opens with a clip-path wipe
 *   data-parallax="12"       subtle vertical drift (percent) while scrolling
 *   data-draw                SVG paths with [pathLength] draw themselves
 *   data-stagger             direct children fade up in sequence
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGsap(
    scope,
    ({ scope: root }) => {
      const q = gsap.utils.selector(root)
      const start = 'top 86%'

      q('[data-reveal]').forEach((el: Element) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 32,
          duration: 1.1,
          scrollTrigger: { trigger: el, start, once: true },
        })
      })

      q('[data-reveal-lines]').forEach((el: Element) => {
        const lines = el.querySelectorAll('.line-mask > span')
        gsap.from(lines, {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start, once: true },
        })
      })

      q('[data-stagger]').forEach((el: Element) => {
        gsap.from(el.children, {
          autoAlpha: 0,
          y: 24,
          duration: 0.9,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start, once: true },
        })
      })

      q('[data-mask]').forEach((el: Element) => {
        const dir = (el as HTMLElement).dataset.mask || 'up'
        const from =
          dir === 'left' ? 'inset(0 100% 0 0)' : dir === 'right' ? 'inset(0 0 0 100%)' : 'inset(100% 0 0 0)'
        const img = el.querySelector('img')
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        tl.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' })
        if (img) tl.from(img, { scale: 1.18, duration: 1.8, ease: 'expo.out' }, 0.1)
      })

      q('[data-parallax]').forEach((el: Element) => {
        const amount = Number((el as HTMLElement).dataset.parallax || 10)
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      q('[data-draw]').forEach((el: Element) => {
        const paths = el.querySelectorAll('[pathLength]')
        gsap.fromTo(
          paths,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 2,
            ease: 'power2.inOut',
            stagger: 0.04,
            scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          },
        )
      })

      // Images finishing late can shift trigger positions.
      const imgs = Array.from(root.querySelectorAll('img')).filter((i) => !i.complete)
      const refresh = () => ScrollTrigger.refresh()
      imgs.forEach((i) => i.addEventListener('load', refresh, { once: true }))
      return () => imgs.forEach((i) => i.removeEventListener('load', refresh))
    },
    deps,
  )
}
