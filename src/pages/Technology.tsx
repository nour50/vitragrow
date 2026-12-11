import { useRef } from 'react'
import { ButtonLink } from '../components/Button'
import { Img } from '../components/Img'
import { Lines } from '../components/Lines'
import { PageHero } from '../components/PageHero'
import { TechExplorer } from '../components/TechExplorer'
import { TECH } from '../data/technology'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { PAGE_META } from '../data/meta'

/** Control-loop diagram: measure → decide → act, drawn on scroll. */
function IntegrationDiagram() {
  const outputs = ['Vents', 'Screens', 'Heating', 'Lighting', 'Irrigation', 'Air handling']
  return (
    <svg className="integ" viewBox="0 0 1000 420" data-draw role="img" aria-labelledby="integ-title integ-desc">
      <title id="integ-title">Integration layer diagram</title>
      <desc id="integ-desc">
        Sensors and an outdoor weather station feed a climate computer, which coordinates vents, screens, heating, lighting,
        irrigation and air handling. Grower targets set the strategy; recorded data feeds back for review.
      </desc>
      <g className="integ__lines">
        <path pathLength={1} d="M200 140 H 400" />
        <path pathLength={1} d="M200 210 H 400" />
        <path pathLength={1} d="M200 280 H 400" />
        {outputs.map((_, i) => (
          <path key={i} pathLength={1} d={`M600 210 C 680 210, 680 ${45 + i * 66}, 760 ${45 + i * 66}`} />
        ))}
        <path pathLength={1} d="M500 300 V 390 H 110 V 302" className="integ__loop" />
      </g>
      <g className="integ__nodes">
        {[
          ['Climate sensors', 140],
          ['Weather station', 210],
          ['Grower targets', 280],
        ].map(([t, y]) => (
          <g key={t as string}>
            <rect x="20" y={(y as number) - 22} width="180" height="44" />
            <text x="110" y={(y as number) + 4} textAnchor="middle">
              {t}
            </text>
          </g>
        ))}
        <rect className="integ__core" x="400" y="120" width="200" height="180" />
        <text x="500" y="200" textAnchor="middle" className="integ__core-t">
          CLIMATE
        </text>
        <text x="500" y="222" textAnchor="middle" className="integ__core-t">
          COMPUTER
        </text>
        {outputs.map((o, i) => (
          <g key={o}>
            <rect x="760" y={23 + i * 66} width="220" height="44" />
            <text x="870" y={49 + i * 66} textAnchor="middle">
              {o}
            </text>
          </g>
        ))}
        <text x="300" y="384" textAnchor="middle" className="integ__small">
          RECORDED DATA → REVIEW → REFINED STRATEGY
        </text>
      </g>
    </svg>
  )
}

export default function Technology() {
  const ref = useRef<HTMLDivElement>(null)
  usePageMeta(PAGE_META['/technology'])
  useReveal(ref)

  return (
    <div ref={ref}>
      <PageHero
        theme="forest"
        crumbs={[{ label: 'Technology' }]}
        eyebrow="Engineering technology"
        lines={['A greenhouse is', <span key="l1" className="light-weight">a system of systems.</span>]}
        intro={
          <p>
            Seven technical disciplines share one building section. The difference between a structure and a growing environment
            is how well they are coordinated.
          </p>
        }
      />

      <section className="theme-forest section--sm section tech-page__explorer" aria-label="Interactive greenhouse section">
        <div className="wrap">
          <TechExplorer />
        </div>
      </section>

      <section className="theme-light section" aria-labelledby="deep-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">System by system</p>
            <Lines as="h2" id="deep-title" className="h2" lines={['Seven disciplines,', 'engineered together.']} />
          </header>
          <nav className="tech-toc" aria-label="Systems on this page">
            <ol role="list">
              {TECH.map((t) => (
                <li key={t.id}>
                  <a href={`#tech-${t.id}`}>
                    <span className="mono">{t.n}</span> {t.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="tech-deep">
            {TECH.map((t, i) => (
              <article key={t.id} id={`tech-${t.id}`} className={`tech-deep__item ${i % 2 ? 'is-flip' : ''}`} aria-labelledby={`h-${t.id}`}>
                <div className="tech-deep__img frame" data-mask={i % 2 ? 'left' : 'right'}>
                  <Img name={t.image} sizes="(min-width: 900px) 40vw, 100vw" />
                </div>
                <div className="tech-deep__text" data-reveal>
                  <p className="mono">
                    <span className="accent">{t.n}</span> — {t.kicker}
                  </p>
                  <h3 id={`h-${t.id}`} className="h3">
                    {t.title}
                  </h3>
                  <p className="lead">{t.summary}</p>
                  <p className="muted body">{t.body}</p>
                  <ul role="list" className="rule-list tech-deep__points">
                    {t.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="theme-dark section" aria-labelledby="integ-h">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">The integration layer</p>
            <Lines as="h2" id="integ-h" className="h2" lines={['Measure. Decide.', 'Act. Learn.']} />
            <p className="sec-head__intro muted" data-reveal>
              The climate computer turns measurements and grower targets into coordinated actions — and the recorded data becomes the
              basis for the next decision.
            </p>
          </header>
          <IntegrationDiagram />
          <div className="sec-foot">
            <ButtonLink to="/solutions" variant="text">
              See how each system packages the technology
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
