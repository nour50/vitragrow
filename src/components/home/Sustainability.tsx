import { SUSTAINABILITY } from '../../data/content'
import { Img } from '../Img'
import { Lines } from '../Lines'
import './sustainability.css'

export function Sustainability() {
  return (
    <section className="sust theme-dark" aria-labelledby="sust-title">
      <div className="sust__media" aria-hidden="true">
        <div className="sust__parallax" data-parallax="16">
          <Img name="aerial-rows" sizes="100vw" alt="" />
        </div>
      </div>
      <div className="sust__inner wrap">
        <div className="sust__head">
          <p className="eyebrow">07 — Responsible infrastructure</p>
          <Lines as="h2" id="sust-title" className="display sust__title" lines={['More intelligence.', <span key="l1" className="sust__less">Less impact.</span>]} />
        </div>
        <div className="sust__body">
          <p className="lead sust__lead" data-reveal>
            A greenhouse is a long-lived piece of infrastructure. The decisions made in its design — how it handles water, heat,
            light and materials — shape how it performs for decades.
          </p>
          <ol className="sust__list" role="list" data-stagger>
            {SUSTAINABILITY.map((s) => (
              <li key={s.n}>
                <span className="mono accent">{s.n}</span>
                <h3 className="h4">{s.title}</h3>
                <p className="muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="sust__note mono muted">Design principles, not performance claims — outcomes depend on each site, crop and operation.</p>
        </div>
      </div>
    </section>
  )
}
