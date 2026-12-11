import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV, DISCLOSURE } from '../data/content'
import { SYSTEMS } from '../data/systems'

interface Props {
  open: boolean
  onClose: () => void
}

/** Full-screen menu dialog with focus trap, Escape to close and scroll lock. */
export function MobileMenu({ open, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!open) return
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle')
    const focusables = () =>
      [toggle, ...Array.from(el.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))].filter(
        Boolean,
      ) as HTMLElement[]
    const first = el.querySelector<HTMLElement>('a[href]')
    window.setTimeout(() => first?.focus(), 60)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        toggle?.focus()
        return
      }
      if (e.key !== 'Tab') return
      const list = focusables()
      const idx = list.indexOf(document.activeElement as HTMLElement)
      if (e.shiftKey && idx <= 0) {
        e.preventDefault()
        list[list.length - 1]?.focus()
      } else if (!e.shiftKey && idx === list.length - 1) {
        e.preventDefault()
        list[0]?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <div
      id="mobile-menu"
      ref={ref}
      className={`mobile-menu theme-dark ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
    >
      <div className="mobile-menu__grid" aria-hidden="true" />
      <div className="mobile-menu__inner wrap">
        <nav aria-label="Mobile primary">
          <ul role="list" className="mobile-menu__list">
            {NAV.map((item, i) => (
              <li key={item.to} style={{ '--i': i } as React.CSSProperties}>
                <NavLink to={item.to} className="mobile-menu__link" onClick={onClose}>
                  <span className="mono mobile-menu__n">0{i + 1}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__foot" style={{ '--i': NAV.length } as React.CSSProperties}>
          <Link to="/quote" className="btn btn--primary mobile-menu__cta" onClick={onClose}>
            <span className="btn__label">Start a Project</span>
          </Link>
          <ul role="list" className="mobile-menu__systems">
            {SYSTEMS.map((s) => (
              <li key={s.slug}>
                <Link to={`/solutions/${s.slug}`} onClick={onClose} className="mono">
                  {s.code} — {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mobile-menu__note">{DISCLOSURE}</p>
        </div>
      </div>
    </div>
  )
}
