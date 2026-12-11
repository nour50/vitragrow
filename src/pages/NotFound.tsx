import { useRef } from 'react'
import { ButtonLink } from '../components/Button'
import { Img } from '../components/Img'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { NOT_FOUND_META } from '../data/meta'

export default function NotFound() {
  const ref = useRef<HTMLDivElement>(null)
  usePageMeta({ ...NOT_FOUND_META, noindex: true })
  useReveal(ref)
  return (
    <section ref={ref} className="nf theme-dark" aria-labelledby="nf-title">
      <div className="nf__media" aria-hidden="true">
        <Img name="venlo-mono" sizes="100vw" alt="" priority />
      </div>
      <div className="wrap nf__inner">
        <p className="mono nf__code">Error 404 · Section not found</p>
        <p className="nf__num" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1 id="nf-title" className="h2" data-reveal>
          This bay hasn’t been built yet.
        </h1>
        <p className="lead muted" data-reveal>
          The page you were looking for doesn’t exist or has moved. Every other part of the structure is open.
        </p>
        <div className="btn-row" data-reveal>
          <ButtonLink to="/">Back to home</ButtonLink>
          <ButtonLink to="/solutions" variant="ghost">
            View solutions
          </ButtonLink>
          <ButtonLink to="/projects" variant="text">
            Concept projects
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
