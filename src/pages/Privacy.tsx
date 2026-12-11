import { useRef } from 'react'
import { Lines } from '../components/Lines'
import { DISCLOSURE } from '../data/content'
import { IMAGES } from '../data/images'
import { DEMO_MODE } from '../lib/inquiry'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../lib/pageMeta'
import { PAGE_META } from '../data/meta'

export default function Privacy() {
  const ref = useRef<HTMLDivElement>(null)
  usePageMeta({ ...PAGE_META['/privacy'], tone: 'over-light' })
  useReveal(ref)

  return (
    <div ref={ref} className="theme-light">
      <section className="legal" aria-labelledby="page-title">
        <div className="wrap split">
          <div className="split__label">
            <p className="eyebrow">Privacy &amp; credits</p>
          </div>
          <div className="split__main legal__body">
            <Lines as="h1" id="page-title" className="h1" lines={['Privacy,', <span key="l1" className="light-weight">plainly.</span>]} />
            <p className="lead">{DISCLOSURE}</p>

            <h2 className="h3">Forms and personal data</h2>
            {DEMO_MODE ? (
              <p>
                This deployment runs in <strong>demo mode</strong>. The project configurator and the contact form validate your
                answers in your browser and simulate a submission. Nothing you type is transmitted to a server, written to storage,
                logged or shared. Reloading the page clears it.
              </p>
            ) : (
              <p>
                This deployment sends form submissions to a form endpoint configured by the site owner. Information is used only to
                respond to your inquiry.
              </p>
            )}
            <p>
              The site uses no analytics, advertising trackers or third-party cookies. Fonts and images are served from this site
              itself.
            </p>

            <h2 className="h3">Fictional content</h2>
            <p>
              VITRAGROW, its products, specifications, case studies and market regions are invented for demonstration. Specifications
              are illustrative design targets, not tested or certified values. No real clients, installations, offices or results are
              represented.
            </p>

            <h2 className="h3" id="credits">
              Photography credits
            </h2>
            <p>
              All photographs are from Unsplash, used under the Unsplash License. They show real, unrelated greenhouses and
              facilities — none depict a VITRAGROW project.
            </p>
            <div className="legal__table-wrap" role="region" aria-label="Photography credits" tabIndex={0}>
              <table className="spec-table legal__table">
                <thead>
                  <tr>
                    <th scope="col">Image</th>
                    <th scope="col">Photographer</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(IMAGES).map(([key, m]) => (
                    <tr key={key}>
                      <td>{m.alt}</td>
                      <td>{m.author}</td>
                      <td>
                        <a href={m.source} target="_blank" rel="noopener noreferrer">
                          Unsplash<span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="h3">Other assets</h2>
            <ul className="legal__list">
              <li>World map dots generated from Natural Earth land data (public domain).</li>
              <li>Typefaces: Manrope, Inter and JetBrains Mono (SIL Open Font License), self-hosted.</li>
              <li>Icons: Lucide (ISC License).</li>
              <li>Logo, greenhouse section drawings and diagrams: original work for this concept.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
