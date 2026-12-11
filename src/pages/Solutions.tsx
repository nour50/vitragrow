import { useRef } from 'react'
import { ButtonLink } from '../components/Button'
import { ComparisonTool } from '../components/ComparisonTool'
import { Img } from '../components/Img'
import { Lines } from '../components/Lines'
import { PageHero } from '../components/PageHero'
import { SYSTEMS } from '../data/systems'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { PAGE_META } from '../data/meta'

const FACTORS = [
  ['Crop', 'What you grow sets light, climate and irrigation requirements.'],
  ['Climate', 'Local heat, cold, light and wind shape structure and systems.'],
  ['Scale', 'Area, phasing and logistics determine the structural grid.'],
  ['Operation', 'Labour, automation and data ambitions shape the technology package.'],
]

export default function Solutions() {
  const ref = useRef<HTMLDivElement>(null)
  usePageMeta(PAGE_META['/solutions'])
  useReveal(ref)

  return (
    <div ref={ref}>
      <PageHero
        crumbs={[{ label: 'Solutions' }]}
        eyebrow="Greenhouse solutions"
        lines={['Three systems.', <span key="l1" className="light-weight">One integrated approach.</span>]}
        intro={
          <p>
            Every VITRA system starts from the same principle: the structure, climate, water, energy and light of a greenhouse are
            engineered together. What changes is how — and what — you grow.
          </p>
        }
        image="venlo-sunrise"
        imagePosition="50% 70%"
      />

      <section className="theme-light section" aria-label="System index">
        <div className="wrap">
          <ol role="list" className="sys-rows">
            {SYSTEMS.map((s, i) => (
              <li key={s.slug} className={`sys-row ${i % 2 ? 'sys-row--flip' : ''}`}>
                <div className="sys-row__media">
                  <div className="sys-row__img" data-mask={i % 2 ? 'left' : 'right'}>
                    <Img name={s.hero} sizes="(min-width: 900px) 58vw, 100vw" alt="" />
                  </div>
                  <span className="sys-row__big" aria-hidden="true">
                    {s.index}
                  </span>
                </div>
                <div className="sys-row__text" data-reveal>
                  <p className="mono accent">{s.code}</p>
                  <h2 className="sys-row__name">{s.name}</h2>
                  <p className="h4 light-weight">{s.tagline}</p>
                  <p className="muted body">{s.summary}</p>
                  <ul role="list" className="sys-row__hl">
                    {s.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <p className="sys-row__crops">
                    <span className="mono muted">Best suited for</span> {s.crops.join(' · ')}
                  </p>
                  <div className="btn-row">
                    <ButtonLink to={`/solutions/${s.slug}`}>Explore {s.name}</ButtonLink>
                    <ButtonLink to={`/quote?system=${s.slug}`} variant="text">
                      Request a quote
                    </ButtonLink>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-dark section--sm section" aria-labelledby="factors-title">
        <div className="wrap split">
          <div className="split__label">
            <p className="eyebrow">How systems are configured</p>
          </div>
          <div className="split__main">
            <Lines as="h2" id="factors-title" className="h3" lines={['No catalogue greenhouse.', 'Four inputs define every configuration.']} />
            <ol role="list" className="factors" data-stagger>
              {FACTORS.map(([t, d], i) => (
                <li key={t}>
                  <span className="mono accent">F.0{i + 1}</span>
                  <span className="h4">{t}</span>
                  <span className="muted">{d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="theme-stone section" aria-labelledby="compare-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">Interactive comparison</p>
            <Lines as="h2" id="compare-title" className="h2" lines={['Compare the', 'VITRA lineup.']} />
            <p className="sec-head__intro muted" data-reveal>
              Select two or three systems, tell us what you grow, and request a quote for the one that fits.
            </p>
          </header>
          <ComparisonTool headingLevel="h3" id="compare" />
        </div>
      </section>
    </div>
  )
}
