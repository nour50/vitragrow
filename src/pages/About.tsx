import { useRef } from 'react'
import { ButtonLink } from '../components/Button'
import { GlobalMap } from '../components/GlobalMap'
import { Img } from '../components/Img'
import { Lines } from '../components/Lines'
import { PageHero } from '../components/PageHero'
import { DISCLOSURE } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { PAGE_META } from '../data/meta'

const BELIEFS = [
  ['Environments, not enclosures', 'A greenhouse is judged by the conditions it creates for the crop — not by the frame alone.'],
  ['Climate-specific by default', 'Desert heat and northern winters demand different answers. Designs start from the site.'],
  ['Precision over promise', 'We describe approaches and design targets honestly, and verify real performance on real projects.'],
  ['Built to evolve', 'Facilities grow and technology changes. Expansion and upgrade paths are designed in from the start.'],
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  usePageMeta({ ...PAGE_META['/about'], tone: 'over-light' })
  useReveal(ref)

  return (
    <div ref={ref}>
      <PageHero
        theme="light"
        crumbs={[{ label: 'About' }]}
        eyebrow="About VITRAGROW"
        lines={['Built for a world', <span key="l1" className="light-weight">that needs to grow more.</span>]}
        intro={
          <p>
            VITRAGROW imagines a greenhouse engineering company that treats every project as a complete growing environment — where
            structure, climate, water, energy and light are designed as one.
          </p>
        }
      />

      <section className="theme-light section--sm section" aria-labelledby="manifesto-title">
        <div className="wrap about-manifesto">
          <div className="frame about-manifesto__img" data-mask>
            <Img name="greenhouses-dusk" sizes="(min-width: 900px) 60vw, 100vw" />
          </div>
          <div className="about-manifesto__text">
            <p className="eyebrow">Manifesto</p>
            <h2 id="manifesto-title" className="h3" data-reveal>
              Food systems are infrastructure. They deserve the same engineering discipline as any bridge, tower or power plant.
            </h2>
            <p className="body muted" data-reveal>
              Controlled environment agriculture lets growers produce closer to markets, through harsher seasons and with tighter
              control of water and inputs. Getting there depends on engineering that sees the whole system — and on partners who
              explain their choices clearly.
            </p>
          </div>
        </div>
      </section>

      <section className="theme-dark section" aria-labelledby="beliefs-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">What we believe</p>
            <Lines as="h2" id="beliefs-title" className="h2" lines={['Four convictions', 'behind every drawing.']} />
          </header>
          <ol role="list" className="beliefs">
            {BELIEFS.map(([t, d], i) => (
              <li key={t} data-reveal>
                <span className="mono accent">B.0{i + 1}</span>
                <h3 className="h3">{t}</h3>
                <p className="muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-dark section global" aria-labelledby="about-global">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">Global vision</p>
            <Lines
              as="h2"
              id="about-global"
              className="h2"
              lines={['Designed for local climates.', <span key="l1" className="light-weight">Engineered for global ambitions.</span>]}
            />
          </header>
          <GlobalMap />
        </div>
      </section>

      <section className="theme-stone section" aria-labelledby="concept-title">
        <div className="wrap split">
          <div className="split__label">
            <p className="eyebrow">About this website</p>
          </div>
          <div className="split__main">
            <h2 id="concept-title" className="h2" data-reveal>
              A portfolio concept, presented honestly.
            </h2>
            <p className="lead" data-reveal>
              {DISCLOSURE}
            </p>
            <p className="body muted" data-reveal>
              The site demonstrates how a commercial greenhouse manufacturer or construction company could present its systems,
              technology, process and case studies online — including a working comparison tool, an interactive technical model and a
              multi-step project configurator. There are no real offices, staff, clients, certifications or completed installations
              behind the brand, and the photography shows unrelated real facilities.
            </p>
            <div className="btn-row" data-reveal>
              <ButtonLink to="/quote">Try the project configurator</ButtonLink>
              <ButtonLink to="/privacy" variant="text">
                Privacy &amp; image credits
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
