import { useRef } from 'react'
import { ButtonLink } from '../components/Button'
import { Lines } from '../components/Lines'
import { PageHero } from '../components/PageHero'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { PAGE_META } from '../data/meta'

const PREPARE = [
  {
    q: 'What should we know before a first conversation?',
    a: 'Your intended crops, an approximate growing area, the region or site you are considering, and whether this is a new facility, an expansion or a modernisation. Rough answers are fine — refining them is part of discovery.',
  },
  {
    q: 'Do we need a site already?',
    a: 'No. Feasibility work can compare candidate sites against climate, utilities, access and expansion potential before a commitment is made.',
  },
  {
    q: 'How is budget discussed?',
    a: 'Early on, as a range. Budget is a design input: it shapes the system, covering and technology package rather than being an afterthought.',
  },
  {
    q: 'Who signs off structural design?',
    a: 'On any real project, structural design is prepared and verified by licensed engineers against the codes and loads that apply to the site.',
  },
  {
    q: 'What happens after commissioning?',
    a: 'Operator handover, documentation and an agreed support model. Many facilities evolve — expansion and technology upgrades are planned from the first design.',
  },
]

const PRINCIPLES = [
  ['One model', 'Structure and systems are coordinated in a single design model, so conflicts are solved on screen rather than on site.'],
  ['Decisions, documented', 'Every phase ends with clear decisions and a written record before the next phase starts.'],
  ['Designed for operation', 'Maintenance access, logistics and future expansion are part of the brief from day one.'],
]

export default function Process() {
  const ref = useRef<HTMLDivElement>(null)
  usePageMeta({ ...PAGE_META['/process'], tone: 'over-light' })
  useReveal(ref)

  return (
    <div ref={ref}>
      <PageHero
        theme="light"
        crumbs={[{ label: 'Our Process' }]}
        eyebrow="Engineering process"
        lines={['From first question', <span key="l1" className="light-weight">to first harvest.</span>]}
        intro={
          <p>
            A greenhouse project succeeds or fails on coordination. Our process is built around five phases, each with a defined set
            of decisions and deliverables.
          </p>
        }
        image="glasshouse-sunset"
        imagePosition="50% 55%"
      />

      <section className="theme-light section" aria-labelledby="phases-title">
        <div className="wrap">
          <h2 id="phases-title" className="sr-only">
            The five phases
          </h2>
          <ProcessTimeline detailed />
        </div>
      </section>

      <section className="theme-dark section" aria-labelledby="principles-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">How we work</p>
            <Lines as="h2" id="principles-title" className="h2" lines={['Three rules', 'that run through every phase.']} />
          </header>
          <ol role="list" className="principles">
            {PRINCIPLES.map(([t, d], i) => (
              <li key={t} data-reveal>
                <span className="principles__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{t}</h3>
                <p className="muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-stone section" aria-labelledby="faq-title">
        <div className="wrap split">
          <div className="split__label">
            <p className="eyebrow">Before you start</p>
          </div>
          <div className="split__main">
            <h2 id="faq-title" className="h2" data-reveal>
              What to prepare
            </h2>
            <div className="faq">
              {PREPARE.map((item, i) => (
                <details key={item.q} open={i === 0}>
                  <summary>
                    <span className="mono muted">Q.0{i + 1}</span>
                    <span className="faq__q">{item.q}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </summary>
                  <p className="muted">{item.a}</p>
                </details>
              ))}
            </div>
            <div className="btn-row" data-reveal>
              <ButtonLink to="/quote">Start a Project</ButtonLink>
              <ButtonLink to="/contact" variant="text">
                Ask a general question
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
