import { useId, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { TECH } from '../data/technology'
import { GreenhouseSection } from './GreenhouseSection'
import { Img } from './Img'
import './tech.css'

/**
 * Interactive section model: numbered hotspots (real buttons positioned over
 * the drawing), a highlighted system layer with a leader line, and a detail
 * panel that announces changes politely to assistive technology.
 */
export function TechExplorer() {
  const uid = useId()
  const [index, setIndex] = useState(0)
  const item = TECH[index]
  const go = (d: number) => setIndex((i) => (i + d + TECH.length) % TECH.length)
  const panelId = `${uid}-panel`

  return (
    <div className="tech">
      <div className="tech__model">
        <div className="tech__canvas">
          <GreenhouseSection active={item.id} label={{ x: item.x, y: item.y, text: `${item.n} — ${item.title.toUpperCase()}` }} />
          {TECH.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className={`hotspot ${i === index ? 'is-active' : ''}`}
              style={{ left: `${(t.x / 1200) * 100}%`, top: `${(t.y / 640) * 100}%` }}
              aria-pressed={i === index}
              aria-controls={panelId}
              onClick={() => setIndex(i)}
            >
              <span className="sr-only">Show {t.title}</span>
              <span aria-hidden="true">{t.n}</span>
            </button>
          ))}
        </div>

        <ol className="tech__index" role="list" aria-label="Greenhouse systems">
          {TECH.map((t, i) => (
            <li key={t.id}>
              <button
                type="button"
                className={i === index ? 'is-active' : ''}
                aria-pressed={i === index}
                aria-controls={panelId}
                onClick={() => setIndex(i)}
              >
                <span className="mono">{t.n}</span>
                <span>{t.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <aside id={panelId} className="tech__panel" aria-label="System detail">
        <p className="sr-only" aria-live="polite">
          {item.title}. {item.summary}
        </p>
        <div className="tech__panel-inner" key={item.id}>
          <div className="tech__panel-top">
            <span className="tech__n">{item.n}</span>
            <span className="mono muted">/ 0{TECH.length}</span>
          </div>
          <p className="mono accent">{item.kicker}</p>
          <h3 className="h3">{item.title}</h3>
          <p className="tech__summary">{item.summary}</p>
          <div className="tech__thumb">
            <Img name={item.image} sizes="(min-width: 900px) 28vw, 90vw" />
          </div>
          <p className="muted tech__body">{item.body}</p>
          <ul role="list" className="tech__points">
            {item.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="tech__nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous system">
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <span className="mono muted">
            {item.n} of 0{TECH.length}
          </span>
          <button type="button" onClick={() => go(1)} aria-label="Next system">
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  )
}
