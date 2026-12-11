import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { NAV, DISCLOSURE } from '../data/content'
import { SYSTEMS } from '../data/systems'
import { PROJECTS } from '../data/projects'
import { useReveal } from '../hooks/useReveal'
import { prefersReducedMotion } from '../lib/gsap'
import { ButtonLink } from './Button'
import { Lines } from './Lines'
import { LogoMark } from './Logo'
import './footer.css'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  // The configurator and contact pages already are the call to action.
  const showCta = !['/quote', '/contact'].includes(pathname.replace(/\/$/, ''))
  useReveal(ref, [showCta])

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    document.getElementById('top')?.focus({ preventScroll: true })
  }

  return (
    <footer ref={ref} className="site-footer theme-dark" aria-label="Site footer">
      <div className="wrap">
        {showCta && (
        <div className="site-footer__top">
          <p className="eyebrow">Start a project</p>
          <Lines as="h2" id="footer-title" className="site-footer__title display" lines={["Let's build", 'what grows next.']} />
          <div className="site-footer__cta" data-reveal>
            <p className="lead muted">
              Tell us what you want to grow, where, and at what scale. The configurator walks you through the essentials in a
              few minutes.
            </p>
            <ButtonLink to="/quote">Start a Project</ButtonLink>
          </div>
        </div>
        )}

        <div className="site-footer__cols">
          <div className="site-footer__brand">
            <p className="site-footer__statement">
              Engineering the future of growing — structure, climate, water, energy and light, designed as one environment.
            </p>
          </div>
          <nav aria-label="Footer — site">
            <h3 className="mono muted">Navigate</h3>
            <ul role="list">
              <li>
                <Link to="/">Home</Link>
              </li>
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer — solutions">
            <h3 className="mono muted">Solutions</h3>
            <ul role="list">
              {SYSTEMS.map((s) => (
                <li key={s.slug}>
                  <Link to={`/solutions/${s.slug}`}>
                    {s.code} <span className="muted">{s.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/solutions#compare">Compare systems</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Footer — concept projects">
            <h3 className="mono muted">Concept projects</h3>
            <ul role="list">
              {PROJECTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/projects/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer__legal">
          <p className="site-footer__disclosure">
            <span className="tag">Portfolio concept</span>
            {DISCLOSURE}
          </p>
          <div className="site-footer__meta">
            <Link to="/privacy">Privacy &amp; credits</Link>
            <span className="muted">Designed &amp; Developed by Nour</span>
            <button type="button" className="to-top" onClick={toTop}>
              Back to top
              <span className="to-top__icon" aria-hidden="true">
                <ArrowUp size={16} strokeWidth={1.6} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="site-footer__word" aria-hidden="true">
        <LogoMark className="site-footer__mark" />
        <span>
          <b>VITRA</b>GROW
        </span>
      </div>
    </footer>
  )
}
