import { useLayoutEffect, type DependencyList, type RefObject } from 'react'
import { gsap, MOTION_OK } from '../lib/gsap'

type Setup = (ctx: { desktop: boolean; scope: HTMLElement }) => void | (() => void)

/**
 * Runs GSAP setup only when the user has not asked for reduced motion.
 * Everything created inside is scoped to `scope` and reverted on cleanup,
 * so the page is fully readable with motion disabled.
 */
export function useGsap(scope: RefObject<HTMLElement | null>, setup: Setup, deps: DependencyList = []) {
  useLayoutEffect(() => {
    const el = scope.current
    if (!el) return
    const mm = gsap.matchMedia(el)
    mm.add({ motion: MOTION_OK, desktop: '(min-width: 900px)' }, (context) => {
      const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean }
      if (!motion) return
      return setup({ desktop, scope: el })
    })
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
