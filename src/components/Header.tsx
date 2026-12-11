import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV } from '../data/content'
import { useHeaderTone } from '../lib/tone'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import './header.css'

export function Header() {
  const { tone } = useHeaderTone()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        const focusInside = headerRef.current?.contains(document.activeElement)
        // Hide while reading downward, reveal on any upward scroll.
        if (y <= 480 || y < lastY.current - 4) setHidden(false)
        else if (y > lastY.current + 4 && !focusInside) setHidden(true)
        lastY.current = y
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Close the menu whenever the route changes (adjusting state during render, not in an effect).
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpen(false)
  }

  const solid = scrolled || open
  const cls = [
    'site-header',
    solid ? 'is-solid' : `is-top is-${tone}`,
    hidden && !open ? 'is-hidden' : '',
    open ? 'is-menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header ref={headerRef} className={cls} onFocus={() => setHidden(false)}>
        <div className="site-header__inner wrap">
          <Link to="/" className="site-header__logo" aria-label="VITRAGROW — home">
            <Logo />
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <ul role="list">
              {NAV.map((item, i) => (
                <li key={item.to}>
                  <NavLink to={item.to} className="site-nav__link">
                    <span className="site-nav__index" aria-hidden="true">
                      0{i + 1}
                    </span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Link to="/quote" className="header-cta">
            <span className="header-cta__dot" aria-hidden="true" />
            Start a Project
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="menu-toggle__label" aria-hidden="true">
              {open ? 'Close' : 'Menu'}
            </span>
            <span className="menu-toggle__bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
