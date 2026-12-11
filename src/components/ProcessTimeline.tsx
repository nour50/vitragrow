import { useEffect, useRef, useState } from 'react'
import { PHASES } from '../data/content'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../lib/gsap'
import { Img } from './Img'
import './process.css'

/**
 * Vertical engineering journey. A sticky phase counter and a progress rail
 * follow the reader; each phase has its own image crop and composition.
 * `detailed` adds deliverables and durations for the full Process page.
 */
export function ProcessTimeline({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        }),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  useGsap(ref, ({ scope }) => {
    gsap.fromTo(
      scope.querySelector('.ptl__fill'),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: scope.querySelector('.ptl__list'), start: 'top 50%', end: 'bottom 50%', scrub: true },
      },
    )
  })

  return (
    <div ref={ref} className={`ptl ${detailed ? 'ptl--detailed' : ''}`}>
      <div className="ptl__aside" aria-hidden="true">
        <div className="ptl__sticky">
          <span className="mono muted">Phase</span>
          <div className="ptl__counter">
            {PHASES.map((p, i) => (
              <span key={p.n} className={i === active ? 'is-active' : i < active ? 'is-past' : ''}>
                {p.n}
              </span>
            ))}
          </div>
          <span className="ptl__current">{PHASES[active].short}</span>
          <ol className="ptl__mini mono" role="list">
            {PHASES.map((p, i) => (
              <li key={p.n} className={i <= active ? 'is-on' : ''}>
                {p.short}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="ptl__list">
        <span className="ptl__rail" aria-hidden="true">
          <span className="ptl__fill" />
        </span>
        <ol className="ptl__items" role="list">
        {PHASES.map((p, i) => (
          <li
            key={p.n}
            ref={(el) => {
              items.current[i] = el
            }}
            data-index={i}
            className={`ptl__item ptl__item--${i % 3} ${i === active ? 'is-active' : ''}`}
          >
            <span className="ptl__node" aria-hidden="true" />
            <div className="ptl__text">
              <p className="mono ptl__n">
                <span className="accent">{p.n}</span> — {p.duration}
              </p>
              <h3 className="h3">{p.title}</h3>
              <p className="muted body">{p.body}</p>
              {detailed && (
                <ul role="list" className="ptl__deliverables">
                  {p.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="ptl__img" data-mask={i % 2 ? 'left' : 'right'}>
              <Img name={p.image} sizes="(min-width: 900px) 34vw, 90vw" />
            </div>
          </li>
        ))}
        </ol>
      </div>
    </div>
  )
}
