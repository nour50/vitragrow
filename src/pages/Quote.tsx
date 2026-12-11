import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Lines } from '../components/Lines'
import { QuoteForm } from '../components/QuoteForm'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { PAGE_META } from '../data/meta'

export default function Quote() {
  const ref = useRef<HTMLDivElement>(null)
  const [params] = useSearchParams()
  usePageMeta({ ...PAGE_META['/quote'], tone: 'over-light' })
  useReveal(ref)

  return (
    <div ref={ref} className="theme-light quote-page">
      <section className="quote-page__head" aria-labelledby="page-title">
        <div className="wrap quote-page__grid">
          <p className="eyebrow">Start a project · Project configurator</p>
          <Lines as="h1" id="page-title" className="h1" lines={['Let’s scope', <span key="l1" className="light-weight">your growing environment.</span>]} />
          <p className="lead muted quote-page__intro" data-reveal>
            Four short steps capture what an engineering team needs for a first conversation: what you want to grow, where, at what
            scale and when. It takes about three minutes.
          </p>
        </div>
      </section>
      <section className="quote-page__body" aria-label="Project configurator">
        <div className="wrap">
          <QuoteForm initialSystem={params.get('system') ?? undefined} />
        </div>
      </section>
    </div>
  )
}
