import { Img } from '../Img'
import { Lines } from '../Lines'
import './statement.css'

const DISCIPLINES = [
  ['Structure', 'Steel and glass engineered for light and load'],
  ['Climate', 'Air, heat and humidity held to the crop’s targets'],
  ['Water', 'Fertigation delivered, collected and reused'],
  ['Energy', 'Heat captured, stored and screened in'],
  ['Light', 'Daylight maximised, supplemented where needed'],
  ['Data', 'Measured continuously, managed deliberately'],
]

/** Section drawing of one Venlo bay, drawn on scroll. */
function BayDrawing() {
  return (
    <svg className="statement__drawing" viewBox="0 0 480 260" data-draw aria-hidden="true">
      <g className="sd-structure">
        <path pathLength={1} d="M20 230V110L80 70L140 110L200 70L260 110L320 70L380 110L440 70L460 83" />
        <path pathLength={1} d="M20 110H460" />
        <path pathLength={1} d="M260 110V230M20 110L80 128L140 110L200 128L260 110L320 128L380 110L440 128L460 120" />
        <path pathLength={1} d="M0 230H480" />
      </g>
      <g className="sd-system">
        <path pathLength={1} d="M30 150H250M270 150H450" />
        <path pathLength={1} d="M40 220H250M270 220H450" />
        <path pathLength={1} d="M60 220V170M100 220V170M140 220V170M180 220V170M220 220V170M300 220V170M340 220V170M380 220V170M420 220V170" />
      </g>
      <g className="sd-dim">
        <path pathLength={1} d="M20 248H260M20 243v10M260 243v10" />
        <path pathLength={1} d="M470 110V230M465 110h10M465 230h10" />
      </g>
      <text x="140" y="258" textAnchor="middle">SPAN</text>
      <text x="476" y="174" textAnchor="end" transform="rotate(-90 476 174)">GUTTER H</text>
      <text x="450" y="146" textAnchor="end">SCREEN</text>
      <text x="450" y="216" textAnchor="end">HEATING RAIL</text>
    </svg>
  )
}

export function Statement() {
  return (
    <section id="statement" className="statement theme-light section" aria-labelledby="statement-title">
      <div className="wrap">
        <div className="statement__head">
          <p className="eyebrow">01 — Philosophy</p>
          <Lines
            as="h2"
            id="statement-title"
            className="h1 statement__title"
            lines={[
              <span key="l1" className="statement__quiet">We don’t just build greenhouses.</span>,
              'We engineer growing environments.',
            ]}
          />
        </div>

        <div className="statement__body">
          <figure className="statement__fig statement__fig--main">
            <div className="statement__img" data-mask>
              <Img name="roof-dusk" sizes="(min-width: 900px) 40vw, 100vw" />
            </div>
            <figcaption className="mono muted">
              <span>Fig. 01</span> Glass roof at dusk — the envelope as an instrument for light
            </figcaption>
          </figure>

          <div className="statement__copy">
            <p className="lead" data-reveal>
              From structural engineering to intelligent climate systems, VITRAGROW brings every element of controlled
              environment agriculture together into one integrated solution.
            </p>
            <div className="statement__drawing-wrap" data-reveal>
              <BayDrawing />
              <p className="mono muted">Fig. 02 — One bay, six disciplines, a single coordinated section</p>
            </div>
          </div>

          <figure className="statement__fig statement__fig--aside">
            <div className="statement__img" data-mask="left">
              <Img name="glass-bluesky" sizes="(min-width: 900px) 22vw, 60vw" />
            </div>
          </figure>
        </div>

        <ol className="disciplines" aria-label="Integrated disciplines" data-stagger>
          {DISCIPLINES.map(([name, line], i) => (
            <li key={name}>
              <span className="mono disciplines__n">0{i + 1}</span>
              <span className="disciplines__name">{name}</span>
              <span className="disciplines__line">{line}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
