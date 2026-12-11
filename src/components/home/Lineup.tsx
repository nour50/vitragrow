import { useEffect, useRef, useState } from 'react'
import { SYSTEMS } from '../../data/systems'
import { ButtonLink } from '../Button'
import { Img } from '../Img'
import { Lines } from '../Lines'
import './lineup.css'

/**
 * Automotive-style lineup: a sticky image stage on the left that changes as
 * each model's panel scrolls through on the right. No scroll hijacking — the
 * active model is derived from what is in view.
 */
export function Lineup() {
  const [active, setActive] = useState(0)
  const panels = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    panels.current.forEach((p) => p && io.observe(p))
    return () => io.disconnect()
  }, [])

  const current = SYSTEMS[active]

  return (
    <section className="lineup theme-dark section" aria-labelledby="lineup-title">
      <div className="wrap">
        <header className="lineup__head">
          <p className="eyebrow">02 — The system lineup</p>
          <Lines as="h2" id="lineup-title" className="h2" lines={['Three systems.', 'One engineering family.']} />
          <p className="lineup__intro muted" data-reveal>
            Each VITRA system shares the same engineering logic — structure, climate, water, energy and light designed together —
            tuned for a different way of growing.
          </p>
        </header>

        <div className="lineup__body">
          <div className="lineup__stage" aria-hidden="true">
            <div className="lineup__stage-inner">
              {SYSTEMS.map((s, i) => (
                <div key={s.slug} className={`lineup__shot ${i === active ? 'is-active' : ''}`}>
                  <Img name={s.hero} sizes="(min-width: 900px) 58vw, 100vw" alt="" />
                </div>
              ))}
              <div className="lineup__stage-meta">
                <span className="mono">{current.code}</span>
                <span className="lineup__stage-name">{current.name}</span>
              </div>
              <ol className="lineup__pager mono" role="list">
                {SYSTEMS.map((s, i) => (
                  <li key={s.slug} className={i === active ? 'is-active' : ''}>
                    {s.index}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lineup__panels">
            {SYSTEMS.map((s, i) => (
              <article
                key={s.slug}
                ref={(el) => {
                  panels.current[i] = el
                }}
                data-index={i}
                className={`lineup__panel ${i === active ? 'is-active' : ''}`}
                aria-labelledby={`lineup-${s.slug}`}
              >
                <div className="lineup__panel-img">
                  <Img name={s.hero} sizes="100vw" />
                </div>
                <p className="mono lineup__code">
                  <span className="accent">{s.code}</span>
                  <span className="muted">/ 0{SYSTEMS.length}</span>
                </p>
                <h3 id={`lineup-${s.slug}`} className="lineup__name">
                  {s.name}
                </h3>
                <p className="lineup__tagline">{s.tagline}</p>
                <p className="muted body">{s.summary}</p>
                <dl className="lineup__specs">
                  {s.specs.slice(0, 4).map((row) => (
                    <div key={row.label}>
                      <dt className="mono muted">{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="lineup__crops">
                  <span className="mono muted">Best suited for</span>
                  <ul role="list">
                    {s.crops.map((c) => (
                      <li key={c} className="tag">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="btn-row">
                  <ButtonLink to={`/solutions/${s.slug}`}>Explore {s.name}</ButtonLink>
                  <ButtonLink to="/solutions#compare" variant="text">
                    Compare systems
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="lineup__note mono muted">Specifications are illustrative design targets for a fictional brand — not tested or certified values.</p>
      </div>
    </section>
  )
}
