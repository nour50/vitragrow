import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router-dom'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { ToneProvider } from './ToneProvider'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollProgress } from './ScrollProgress'

function RouteFrame() {
  const { pathname, hash } = useLocation()
  const navigation = useNavigation()
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)
  const [announce, setAnnounce] = useState('')

  // Page entrance + focus management on client-side navigation.
  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main) return
    if (first.current) {
      first.current = false
      return
    }
    if (!hash) main.focus({ preventScroll: true })
    if (!prefersReducedMotion()) {
      gsap.fromTo(main, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'all' })
    }
  }, [pathname, hash])

  useEffect(() => {
    // Announce the new page title to screen readers after meta updates.
    const t = window.setTimeout(() => setAnnounce(document.title), 120)
    const r = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    if (hash) {
      window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 80)
    }
    return () => {
      window.clearTimeout(t)
      window.clearTimeout(r)
    }
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <span id="top" tabIndex={-1} className="sr-only">
        Top of page
      </span>
      <Header />
      <ScrollProgress />
      <div className={`route-loading ${navigation.state === 'loading' ? 'is-active' : ''}`} aria-hidden="true" />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<div className="page-fallback" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announce}
      </p>
      <ScrollRestoration getKey={(location) => location.pathname} />
    </>
  )
}

export function Layout() {
  return (
    <ToneProvider>
      <RouteFrame />
    </ToneProvider>
  )
}
