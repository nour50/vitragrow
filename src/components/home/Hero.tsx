import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { ButtonLink } from '../Button'
import { Img } from '../Img'
import './hero.css'

const DISCIPLINES = ['Structure', 'Climate', 'Water', 'Energy', 'Light', 'Data']

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, ({ scope }) => {
    const q = gsap.utils.selector(scope)
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.fromTo(
      q('.hero__frame'),
      { clipPath: 'inset(14% 10% 14% 10%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 2.2, ease: 'expo.inOut' },
    )
      .fromTo(q('.hero__media img'), { scale: 1.32 }, { scale: 1.06, duration: 3.2, ease: 'expo.out' }, 0)
      .from(q('.hero__gridline'), { scaleY: 0, duration: 1.6, stagger: 0.08, ease: 'expo.inOut' }, 0.3)
      .from(q('.hero__title .line-mask > span'), { yPercent: 115, duration: 1.5, stagger: 0.12 }, 0.95)
      .from(q('.hero__eyebrow'), { autoAlpha: 0, y: 12, duration: 1 }, 1.0)
      .from(q('.hero__aside > *'), { autoAlpha: 0, y: 22, duration: 1.2, stagger: 0.1 }, 1.35)
      .from(q('.hero__annot, .hero__foot > *'), { autoAlpha: 0, duration: 1.2, stagger: 0.06 }, 1.6)
      .from(q('.hero__dim path'), { strokeDashoffset: 1, strokeDasharray: 1, duration: 1.6, ease: 'power2.inOut' }, 1.4)

    // Slow settle after the reveal, then hand over to scroll.
    tl.to(q('.hero__media img'), { scale: 1, duration: 14, ease: 'none' }, 3.2)

    gsap.to(q('.hero__media'), {
      yPercent: 14,
      ease: 'none',
      scrollTrigger: { trigger: scope, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to(q('.hero__content'), {
      yPercent: -18,
      autoAlpha: 0.15,
      ease: 'none',
      scrollTrigger: { trigger: scope, start: '30% top', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section ref={ref} className="hero theme-dark" aria-labelledby="hero-title">
      <div className="hero__frame">
        <div className="hero__media">
          <Img name="hero-structure-sunrise" priority sizes="100vw" position="50% 62%" />
        </div>
        <div className="hero__shade" aria-hidden="true" />
      </div>

      <div className="hero__grid wrap" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="hero__gridline" />
        ))}
      </div>

      <div className="hero__annot hero__annot--tl mono" aria-hidden="true">
        <span>Sect. A—A′</span>
        <span className="muted">Ref. VG—000 / Concept</span>
      </div>
      <div className="hero__annot hero__annot--tr mono" aria-hidden="true">
        <span>Bay 4.00 m</span>
        <span className="muted">Span 9.60 m · Illustrative</span>
      </div>

      <div className="hero__content wrap">
        <p className="eyebrow hero__eyebrow">Advanced Greenhouse Engineering</p>
        <h1 id="hero-title" className="display hero__title">
          <span className="line-mask">
            <span>Engineering the</span>
          </span>
          <span className="line-mask">
            <span>
              Future of <em>Growing.</em>
            </span>
          </span>
        </h1>
        <div className="hero__aside">
          <p className="lead">
            Precision-engineered greenhouse environments designed to unlock agricultural potential, optimize performance, and
            build a more resilient food system.
          </p>
          <div className="btn-row">
            <ButtonLink to="/solutions">Explore Our Solutions</ButtonLink>
            <ButtonLink to="/quote" variant="ghost">
              Start a Project
            </ButtonLink>
          </div>
        </div>
      </div>

      <svg className="hero__dim" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 10H1000M0 4v12M1000 4v12M250 7v6M500 7v6M750 7v6" pathLength={1} />
      </svg>

      <div className="hero__foot wrap">
        <a href="#statement" className="scroll-cue">
          <span className="scroll-cue__line" aria-hidden="true" />
          <span className="mono">Scroll to explore</span>
          <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
        </a>
        <ul role="list" className="hero__disciplines mono" aria-label="Integrated disciplines">
          {DISCIPLINES.map((d, i) => (
            <li key={d}>
              <span className="muted">0{i + 1}</span> {d}
            </li>
          ))}
        </ul>
        <p className="mono hero__concept">Portfolio concept · fictional brand</p>
      </div>
    </section>
  )
}
