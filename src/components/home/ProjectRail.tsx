import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { getSystem } from '../../data/systems'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { ButtonLink } from '../Button'
import { Img } from '../Img'
import { Lines } from '../Lines'
import './rail.css'

/**
 * Desktop: the section pins and the track glides horizontally as you scroll
 * (native scroll position drives it, so keyboard, back/forward and scrollbar
 * all keep working). Keyboard focus on an off-screen card scrolls to it.
 * Mobile / reduced motion: a plain vertical list.
 */
export function ProjectRail() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, ({ desktop, scope }) => {
    if (!desktop) return
    const track = scope.querySelector<HTMLElement>('.rail__track')
    const pin = scope.querySelector<HTMLElement>('.rail__pin')
    if (!track || !pin) return
    scope.classList.add('is-pinned')
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    })
    gsap.to(scope.querySelector('.rail__progress span'), {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${distance()}`, scrub: true },
    })

    const onFocus = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.rail__card')
      const st = tween.scrollTrigger
      if (!card || !st) return
      const ratio = Math.min(1, Math.max(0, (card.offsetLeft - window.innerWidth * 0.1) / distance()))
      window.scrollTo({ top: st.start + (st.end - st.start) * ratio, behavior: 'auto' })
    }
    track.addEventListener('focusin', onFocus)
    return () => {
      track.removeEventListener('focusin', onFocus)
      scope.classList.remove('is-pinned')
    }
  })

  return (
    <section ref={ref} className="rail theme-dark" aria-labelledby="rail-title">
      <div className="rail__pin">
        <div className="rail__head wrap">
          <p className="eyebrow">05 — Concept projects</p>
          <Lines as="h2" id="rail-title" className="h2" lines={['Four climates.', 'Four engineering stories.']} />
          <p className="rail__disclaimer muted">
            <span className="tag">Fictional</span> Demonstration case studies created for this concept. No real clients, sites or
            results are represented.
          </p>
        </div>

        <ul className="rail__track" role="list">
          {PROJECTS.map((p) => {
            const sys = getSystem(p.system)
            return (
              <li key={p.slug} className="rail__card">
                <Link to={`/projects/${p.slug}`} className="rail__link">
                  <div className="rail__img">
                    <Img name={p.hero} sizes="(min-width: 900px) 56vw, 100vw" />
                    <span className="rail__coords mono">{p.coords}</span>
                  </div>
                  <div className="rail__meta">
                    <span className="rail__index">{p.index}</span>
                    <div className="rail__text">
                      <span className="mono muted">
                        {p.code} · {p.location}
                      </span>
                      <h3 className="rail__name">{p.name}</h3>
                      <p className="rail__app">{p.application}</p>
                      <span className="mono rail__sys">
                        {sys?.code} {sys?.name}
                      </span>
                    </div>
                    <span className="rail__arrow" aria-hidden="true">
                      <ArrowUpRight size={22} strokeWidth={1.4} />
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
          <li className="rail__card rail__card--end">
            <div>
              <p className="mono muted">Explore</p>
              <p className="rail__end-title">All concept case studies, filterable by system and region.</p>
              <ButtonLink to="/projects" variant="ghost">
                View all projects
              </ButtonLink>
            </div>
          </li>
        </ul>

        <div className="rail__progress wrap" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}
