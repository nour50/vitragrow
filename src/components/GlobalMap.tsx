import { useState } from 'react'
import { REGIONS, project } from '../data/content'
import { WORLD_DOTS_PATH } from '../data/worldDots'
import './globalmap.css'

/**
 * Custom dotted world map (Natural Earth land, public domain). Markers are an
 * illustrative market-coverage concept — not offices or operations.
 */
export function GlobalMap() {
  const [active, setActive] = useState<string>('na')
  return (
    <figure className="gmap">
      <div className="gmap__canvas">
        <svg viewBox="0 0 1000 367" className="gmap__svg" aria-hidden="true" focusable="false">
          <g className="gmap__grid">
            {Array.from({ length: 11 }).map((_, i) => (
              <path key={`v${i}`} d={`M${i * 100} 0V367`} />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <path key={`h${i}`} d={`M0 ${i * 91.7}H1000`} />
            ))}
          </g>
          <path className="gmap__dots" d={WORLD_DOTS_PATH} />
          {REGIONS.map((r) => {
            const { x, y } = project(r.lon, r.lat)
            const on = r.id === active
            return (
              <g key={r.id} className={`gmap__marker ${on ? 'is-active' : ''}`} transform={`translate(${x} ${y})`}>
                <circle r="22" className="gmap__pulse" />
                <circle r="9" className="gmap__ring" />
                <circle r="3.5" className="gmap__core" />
              </g>
            )
          })}
        </svg>
        {REGIONS.map((r) => {
          const { x, y } = project(r.lon, r.lat)
          return (
            <button
              key={r.id}
              type="button"
              className={`gmap__label ${r.id === active ? 'is-active' : ''} ${x > 750 ? 'is-left' : ''}`}
              style={{ left: `${x / 10}%`, top: `${(y / 367) * 100}%` }}
              aria-pressed={r.id === active}
              onClick={() => setActive(r.id)}
              onMouseEnter={() => setActive(r.id)}
              onFocus={() => setActive(r.id)}
            >
              <span className="mono">{r.name}</span>
            </button>
          )
        })}
      </div>
      <figcaption className="gmap__caption">
        <span className="tag">Illustrative</span>
        <span className="mono muted">
          Market coverage concept — not a representation of offices, facilities or completed projects.
        </span>
      </figcaption>
      <ul role="list" className="gmap__legend">
        {REGIONS.map((r, i) => (
          <li key={r.id} className={r.id === active ? 'is-active' : ''}>
            <span className="mono muted">R.0{i + 1}</span>
            <span className="gmap__legend-name">{r.name}</span>
            <span className="muted">{r.note}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
