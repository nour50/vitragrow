import { useRef } from 'react'
import { ComparisonTool } from '../components/ComparisonTool'
import { GlobalMap } from '../components/GlobalMap'
import { Lines } from '../components/Lines'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { TechExplorer } from '../components/TechExplorer'
import { ButtonLink } from '../components/Button'
import { Hero } from '../components/home/Hero'
import { Statement } from '../components/home/Statement'
import { Lineup } from '../components/home/Lineup'
import { ProjectRail } from '../components/home/ProjectRail'
import { Sustainability } from '../components/home/Sustainability'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { PAGE_META } from '../data/meta'

export default function Home() {
  const ref = useRef<HTMLDivElement>(null)
  usePageMeta(PAGE_META['/'])
  useReveal(ref)

  return (
    <div ref={ref}>
      <Hero />
      <Statement />
      <Lineup />

      <section className="theme-stone section" aria-labelledby="compare-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">03 — Compare</p>
            <Lines as="h2" id="compare-title" className="h2" lines={['Find the right', 'starting point.']} />
            <p className="sec-head__intro muted" data-reveal>
              Compare structure, covering, climate, automation and maintenance side by side — then request a quote for the system
              that fits.
            </p>
          </header>
          <ComparisonTool headingLevel="h3" id="compare-home" />
        </div>
      </section>

      <section className="theme-forest section" aria-labelledby="tech-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">04 — Engineering technology</p>
            <Lines as="h2" id="tech-title" className="h2" lines={['Inside a working', 'greenhouse.']} />
            <p className="sec-head__intro muted" data-reveal>
              Seven systems share one section. Select a marker to see how each one contributes to the growing environment.
            </p>
          </header>
          <TechExplorer />
          <div className="sec-foot">
            <ButtonLink to="/technology" variant="text">
              Explore the technology in depth
            </ButtonLink>
          </div>
        </div>
      </section>

      <ProjectRail />

      <section className="theme-light section" aria-labelledby="process-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">06 — Our process</p>
            <Lines as="h2" id="process-title" className="h2" lines={['From first question', 'to first harvest.']} />
            <p className="sec-head__intro muted" data-reveal>
              Five phases, one accountable team. Every phase ends with a clear set of decisions before the next begins.
            </p>
          </header>
          <ProcessTimeline />
          <div className="sec-foot">
            <ButtonLink to="/process" variant="text">
              See the full engineering process
            </ButtonLink>
          </div>
        </div>
      </section>

      <Sustainability />

      <section className="theme-dark section global" aria-labelledby="global-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">08 — Global vision</p>
            <Lines
              as="h2"
              id="global-title"
              className="h2"
              lines={['Designed for local climates.', <span key="l1" className="light-weight">Engineered for global ambitions.</span>]}
            />
            <p className="sec-head__intro muted" data-reveal>
              Desert heat, northern winters, maritime light, tropical humidity: the brand is conceived around engineering for the
              specific climate rather than exporting one design everywhere.
            </p>
          </header>
          <GlobalMap />
        </div>
      </section>
    </div>
  )
}
