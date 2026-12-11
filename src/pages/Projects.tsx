import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Img } from '../components/Img'
import { PageHero } from '../components/PageHero'
import { PROJECTS } from '../data/projects'
import { SYSTEMS, getSystem } from '../data/systems'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { PAGE_META } from '../data/meta'

const REGIONS = ['North America', 'Europe'] as const

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const [params, setParams] = useSearchParams()
  const system = params.get('system') ?? 'all'
  const region = params.get('region') ?? 'all'

  usePageMeta(PAGE_META['/projects'])

  const list = PROJECTS.filter((p) => (system === 'all' || p.system === system) && (region === 'all' || p.region === region))
  useReveal(ref, [system, region])

  const setFilter = (key: 'system' | 'region', value: string) => {
    const next = new URLSearchParams(params)
    if (value === 'all') next.delete(key)
    else next.set(key, value)
    setParams(next, { preventScrollReset: true })
  }

  return (
    <div ref={ref}>
      <PageHero
        crumbs={[{ label: 'Projects' }]}
        eyebrow="Concept projects"
        lines={['Engineering stories', <span key="l1" className="light-weight">for four climates.</span>]}
        intro={
          <p>
            Each case study starts from a climate and a crop, then works through the engineering decisions. They are design studies
            — not completed installations.
          </p>
        }
        meta={
          <p className="proj-disclose">
            <span className="tag">Fictional</span> All projects are illustrative demonstrations. No real clients, sites or results are
            represented, and photographs show unrelated facilities.
          </p>
        }
      />

      <section className="theme-dark section--sm section proj-index" aria-label="Project list">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter projects">
            <div className="filters__group">
              <span className="mono muted" id="f-sys">
                System
              </span>
              <div role="group" aria-labelledby="f-sys" className="filters__opts">
                {[{ slug: 'all', name: 'All' }, ...SYSTEMS].map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    className="crop-chip"
                    aria-pressed={system === s.slug}
                    onClick={() => setFilter('system', s.slug)}
                  >
                    {s.slug === 'all' ? 'All systems' : s.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="filters__group">
              <span className="mono muted" id="f-reg">
                Region
              </span>
              <div role="group" aria-labelledby="f-reg" className="filters__opts">
                {['all', ...REGIONS].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className="crop-chip"
                    aria-pressed={region === r}
                    onClick={() => setFilter('region', r)}
                  >
                    {r === 'all' ? 'All regions' : r}
                  </button>
                ))}
              </div>
            </div>
            <p className="mono filters__count" aria-live="polite">
              {list.length} of {PROJECTS.length} projects
            </p>
          </div>

          {list.length === 0 ? (
            <div className="proj-empty">
              <p className="h3">No concept project matches that combination.</p>
              <button type="button" className="btn btn--ghost" onClick={() => setParams({}, { preventScrollReset: true })}>
                <span className="btn__label">Clear filters</span>
              </button>
            </div>
          ) : (
            <ol role="list" className="proj-list" key={`${system}-${region}`}>
              {list.map((p, i) => {
                const sys = getSystem(p.system)
                return (
                  <li key={p.slug} className={`proj-card ${i % 3 === 0 ? 'proj-card--wide' : ''}`}>
                    <Link to={`/projects/${p.slug}`} className="proj-card__link">
                      <div className="proj-card__img">
                        <Img name={p.cover} sizes={i % 3 === 0 ? '(min-width: 900px) 90vw, 100vw' : '(min-width: 900px) 45vw, 100vw'} />
                        <span className="tag proj-card__tag">Concept</span>
                      </div>
                      <div className="proj-card__meta">
                        <span className="proj-card__n">{p.index}</span>
                        <div>
                          <span className="mono muted">
                            {p.code} · {p.location}
                          </span>
                          <h2 className="proj-card__name">{p.name}</h2>
                          <p className="muted">{p.application}</p>
                        </div>
                        <dl className="proj-card__facts">
                          <div>
                            <dt className="mono muted">Focus</dt>
                            <dd>{p.focus}</dd>
                          </div>
                          <div>
                            <dt className="mono muted">System</dt>
                            <dd>
                              {sys?.code} {sys?.name}
                            </dd>
                          </div>
                        </dl>
                        <span className="rail__arrow" aria-hidden="true">
                          <ArrowUpRight size={22} strokeWidth={1.4} />
                        </span>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ol>
          )}
        </div>
      </section>
    </div>
  )
}
