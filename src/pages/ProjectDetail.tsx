import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Info } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { Img } from '../components/Img'
import { Lines } from '../components/Lines'
import { PROJECTS, getProject } from '../data/projects'
import { getSystem } from '../data/systems'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import NotFound from './NotFound'
import { projectMeta } from '../data/meta'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />
  return <CaseStudy key={project.slug} slug={project.slug} />
}

function CaseStudy({ slug }: { slug: string }) {
  const p = getProject(slug)!
  const sys = getSystem(p.system)!
  const ref = useRef<HTMLDivElement>(null)
  const idx = PROJECTS.findIndex((x) => x.slug === p.slug)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  usePageMeta({
    ...projectMeta(p),
  })
  useReveal(ref, [slug])

  return (
    <article ref={ref} aria-labelledby="page-title">
      <section className="fhero theme-dark cs-hero">
        <div className="fhero__media">
          <div data-parallax="12" style={{ position: 'absolute', inset: '-8% 0' }}>
            <Img name={p.hero} priority sizes="100vw" />
          </div>
        </div>
        <div className="fhero__content wrap">
          <nav aria-label="Breadcrumb">
            <ol role="list" className="crumbs mono">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/projects">Projects</Link>
              </li>
              <li>
                <span aria-current="page">{p.name}</span>
              </li>
            </ol>
          </nav>
          <div className="cs-hero__top">
            <span className="tag cs-tag">Concept project · Fictional</span>
            <span className="mono">{p.coords}</span>
          </div>
          <Lines as="h1" id="page-title" className="display cs-hero__title" lines={[p.name]} />
          <dl className="databar" style={{ ['--n' as string]: 4 }}>
            <div>
              <dt className="mono">Location</dt>
              <dd>{p.location}</dd>
            </div>
            <div>
              <dt className="mono">Application</dt>
              <dd>{p.application}</dd>
            </div>
            <div>
              <dt className="mono">System</dt>
              <dd>
                <Link className="cs-syslink" to={`/solutions/${sys.slug}`}>
                  {sys.code} {sys.name}
                </Link>
              </dd>
            </div>
            <div>
              <dt className="mono">Project ID</dt>
              <dd>{p.code}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="theme-light section" aria-labelledby="brief-title">
        <div className="wrap split">
          <div className="split__label">
            <p className="eyebrow">The brief</p>
            <p className="disclaimer cs-disclaimer">
              <Info size={16} aria-hidden="true" />
              Fictional demonstration project. No client, site or measured result is represented; images show unrelated facilities.
            </p>
          </div>
          <div className="split__main">
            <h2 id="brief-title" className="h3 sysd-overview cs-lede" data-reveal>
              {p.lede}
            </h2>
            <dl className="cs-context" data-stagger>
              <div>
                <dt className="mono muted">Engineering focus</dt>
                <dd className="h4">{p.focus}</dd>
              </div>
              {p.context.map((c) => (
                <div key={c.label}>
                  <dt className="mono muted">{c.label}</dt>
                  <dd className="h4">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="theme-dark section" aria-labelledby="challenge-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">Engineering challenges</p>
            <Lines as="h2" id="challenge-title" className="h2" lines={['What the site', 'asks of the building.']} />
          </header>
          <ol role="list" className="cs-challenges">
            {p.challenges.map((c, i) => (
              <li key={c.title} data-reveal>
                <span className="cs-challenges__n">C.0{i + 1}</span>
                <h3 className="h3">{c.title}</h3>
                <p className="muted">{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-stone section" aria-labelledby="solution-title">
        <div className="wrap cs-solution">
          <div className="cs-solution__img frame" data-mask>
            <Img name={p.gallery[0]} sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
          <div className="cs-solution__text">
            <p className="eyebrow">Proposed solution</p>
            <h2 id="solution-title" className="h3" data-reveal>
              {sys.code} {sys.name}, configured for {p.location.split(',')[0]}.
            </h2>
            {p.solution.map((s) => (
              <p key={s.slice(0, 16)} className="body" data-reveal>
                {s}
              </p>
            ))}
            <ButtonLink to={`/solutions/${sys.slug}`} variant="text">
              About {sys.name}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="theme-light section" aria-labelledby="narrative-title">
        <div className="wrap">
          <div className="split">
            <div className="split__label">
              <p className="eyebrow">Project narrative</p>
            </div>
            <div className="split__main cs-narrative">
              <h2 id="narrative-title" className="sr-only">
                Project narrative
              </h2>
              {p.narrative.map((n, i) => (
                <p key={i} className={i === 0 ? 'lead' : 'body'} data-reveal>
                  {n}
                </p>
              ))}
            </div>
          </div>
          <div className="cs-pair">
            <div className="frame cs-pair__a" data-mask="right">
              <Img name={p.gallery[1]} sizes="(min-width: 900px) 55vw, 100vw" />
            </div>
            <div className="frame cs-pair__b" data-mask="left">
              <Img name={p.gallery[2]} sizes="(min-width: 900px) 32vw, 100vw" />
            </div>
          </div>
          <p className="mono muted cs-credit">Reference photography of unrelated facilities — see Privacy &amp; credits.</p>
        </div>
      </section>

      <section className="theme-forest section" aria-labelledby="hl-title">
        <div className="wrap">
          <header className="sec-head">
            <p className="eyebrow">Technical highlights</p>
            <Lines as="h2" id="hl-title" className="h2" lines={['Four decisions', 'that shape the concept.']} />
          </header>
          <ul role="list" className="cs-hl" data-stagger>
            {p.highlights.map((h, i) => (
              <li key={h.label}>
                <span className="mono accent">H.0{i + 1}</span>
                <span className="h4">{h.label}</span>
                <span className="muted">{h.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cs-next theme-dark" aria-label="Next project">
        <Link to={`/projects/${next.slug}`} className="cs-next__link">
          <div className="cs-next__img">
            <Img name={next.hero} sizes="100vw" alt="" />
          </div>
          <div className="wrap cs-next__text">
            <span className="mono">Next concept project — {next.index}</span>
            <span className="display cs-next__name">{next.name}</span>
            <span className="muted">
              {next.location} · {next.application}
            </span>
          </div>
        </Link>
      </section>
    </article>
  )
}
