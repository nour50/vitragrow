import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Info } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { Img } from '../components/Img'
import { Lines } from '../components/Lines'
import { SYSTEMS, getSystem } from '../data/systems'
import { PROJECTS } from '../data/projects'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import NotFound from './NotFound'
import { systemMeta } from '../data/meta'

export default function SystemDetail() {
  const { slug } = useParams()
  const system = getSystem(slug)
  if (!system) return <NotFound />
  return <SystemPage key={system.slug} slug={system.slug} />
}

function SystemPage({ slug }: { slug: string }) {
  const s = getSystem(slug)!
  const ref = useRef<HTMLDivElement>(null)
  usePageMeta({
    ...systemMeta(s),
  })
  useReveal(ref, [slug])
  const others = SYSTEMS.filter((o) => o.slug !== s.slug)
  const related = PROJECTS.filter((p) => p.system === s.slug)

  return (
    <div ref={ref}>
      <section className="fhero theme-dark sysd-hero" aria-labelledby="page-title">
        <div className="fhero__media">
          <div data-parallax="12" style={{ position: 'absolute', inset: '-8% 0' }}>
            <Img name={s.hero} priority sizes="100vw" />
          </div>
        </div>
        <div className="fhero__content wrap">
          <nav aria-label="Breadcrumb">
            <ol role="list" className="crumbs mono">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/solutions">Solutions</Link>
              </li>
              <li>
                <span aria-current="page">{s.name}</span>
              </li>
            </ol>
          </nav>
          <div className="sysd-hero__row">
            <div>
              <p className="mono accent">
                {s.code} · System {s.index} of 03
              </p>
              <Lines as="h1" id="page-title" className="sysd-hero__name" lines={[s.name]} />
            </div>
            <div className="sysd-hero__aside" data-reveal>
              <p className="lead">{s.tagline}</p>
              <div className="btn-row">
                <ButtonLink to={`/quote?system=${s.slug}`}>Request a quote</ButtonLink>
                <ButtonLink to="/solutions#compare" variant="ghost">
                  Compare
                </ButtonLink>
              </div>
            </div>
          </div>
          <dl className="databar" style={{ ['--n' as string]: 4 }}>
            {s.specs.slice(0, 2).map((r) => (
              <div key={r.label}>
                <dt className="mono">{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
            <div>
              <dt className="mono">Best suited for</dt>
              <dd>{s.crops.slice(0, 3).join(', ')}</dd>
            </div>
            <div>
              <dt className="mono">Status</dt>
              <dd>Illustrative concept system</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="theme-light section" aria-labelledby="overview-title">
        <div className="wrap split">
          <div className="split__label">
            <p className="eyebrow">Overview</p>
          </div>
          <div className="split__main">
            <h2 id="overview-title" className="h3 sysd-overview" data-reveal>
              {s.summary}
            </h2>
            <div className="sysd-cols" data-reveal>
              {s.description.map((d) => (
                <p key={d.slice(0, 20)} className="body muted">
                  {d}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="theme-light section--sm section sysd-spec" aria-labelledby="spec-title">
        <div className="wrap sysd-spec__grid">
          <div className="sysd-spec__table">
            <p className="eyebrow">Specification preview</p>
            <h2 id="spec-title" className="h3">
              Technical outline
            </h2>
            <table className="spec-table">
              <caption className="sr-only">{s.name} illustrative specification</caption>
              <tbody>
                {s.specs.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="disclaimer">
              <Info size={16} aria-hidden="true" />
              Illustrative design targets for a fictional brand. Not independently tested or certified. Real projects are engineered
              and verified for their site, codes and loads.
            </p>
          </div>
          <figure className="sysd-spec__fig">
            <div className="frame" data-mask>
              <Img name={s.gallery[0]} sizes="(min-width: 900px) 45vw, 100vw" />
            </div>
            <figcaption className="mono muted">Reference image — not a VITRAGROW installation</figcaption>
          </figure>
        </div>
      </section>

      <section className="theme-dark section" aria-labelledby="features-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">Engineering features</p>
            <Lines as="h2" id="features-title" className="h2" lines={['What makes', `${s.name} different.`]} />
          </header>
          <ol role="list" className="feat">
            {s.features.map((f, i) => (
              <li key={f.title} className="feat__row">
                <span className="feat__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 feat__title">{f.title}</h3>
                <p className="muted feat__body">{f.body}</p>
                {i < 2 && (
                  <div className={`feat__img feat__img--${i}`} data-mask={i ? 'left' : 'right'}>
                    <Img name={s.gallery[i + 1]} sizes="(min-width: 900px) 30vw, 90vw" />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-stone section" aria-labelledby="config-title">
        <div className="wrap split">
          <div className="split__label">
            <p className="eyebrow">Configurations</p>
          </div>
          <div className="split__main">
            <h2 id="config-title" className="h3" data-reveal>
              Typical starting configurations
            </h2>
            <ul role="list" className="configs" data-stagger>
              {s.configurations.map((c) => (
                <li key={c.name}>
                  <span className="h4">{c.name}</span>
                  <span className="muted">{c.detail}</span>
                </li>
              ))}
            </ul>
            <div className="crops-big" data-reveal>
              <p className="mono muted">Suitable crops</p>
              <p className="crops-big__list">
                {s.crops.map((c, i) => (
                  <span key={c}>
                    {c}
                    {i < s.crops.length - 1 && <span className="crops-big__sep"> / </span>}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sysd-plate" aria-hidden="true">
        <div data-parallax="14" className="sysd-plate__inner">
          <Img name={s.gallery[3]} sizes="100vw" alt="" />
        </div>
      </section>

      <section className="theme-dark section" aria-labelledby="more-title">
        <div className="wrap">
          {related.length > 0 && (
            <div className="sysd-related" data-reveal>
              <p className="eyebrow">Applied in concept projects</p>
              <ul role="list">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/projects/${p.slug}`} className="sysd-related__link">
                      <span className="mono muted">{p.code}</span>
                      <span className="h4">{p.name}</span>
                      <span className="muted">{p.location}</span>
                      <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <h2 id="more-title" className="eyebrow sysd-more-title">
            Other systems
          </h2>
          <ul role="list" className="sysd-others">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/solutions/${o.slug}`} className="sysd-other">
                  <div className="sysd-other__img">
                    <Img name={o.hero} sizes="(min-width: 900px) 45vw, 100vw" alt="" />
                  </div>
                  <span className="mono accent">{o.code}</span>
                  <span className="sysd-other__name">{o.name}</span>
                  <span className="muted">{o.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
