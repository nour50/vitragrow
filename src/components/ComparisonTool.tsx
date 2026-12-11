import { useId, useMemo, useState } from 'react'
import { Check } from 'lucide-react'
import { COMPARISON, CROP_MATCH, LEVEL_LABEL, SYSTEMS, type Level, type SystemSlug } from '../data/systems'
import { ButtonLink } from './Button'
import './comparison.css'

function Meter({ level }: { level: Level }) {
  return (
    <span className="meter" role="img" aria-label={`Rating: ${LEVEL_LABEL[level]}`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= level ? 'is-on' : ''} />
      ))}
      <span className="meter__label mono" aria-hidden="true">
        {LEVEL_LABEL[level]}
      </span>
    </span>
  )
}

interface Props {
  headingLevel?: 'h2' | 'h3'
  id?: string
}

/**
 * Functional comparison: choose which systems to compare (minimum two), get a
 * recommendation from the crop helper, and request a quote for any column.
 */
export function ComparisonTool({ headingLevel: H = 'h2', id = 'compare' }: Props) {
  const uid = useId()
  const [selected, setSelected] = useState<SystemSlug[]>(['venlo', 'clearspan', 'control'])
  const [crop, setCrop] = useState<string | null>(null)

  const recommended = useMemo(() => CROP_MATCH.find((c) => c.id === crop)?.system ?? null, [crop])
  const columns = SYSTEMS.filter((s) => selected.includes(s.slug))

  const toggle = (slug: SystemSlug) => {
    setSelected((cur) => {
      if (cur.includes(slug)) return cur.length <= 2 ? cur : cur.filter((s) => s !== slug)
      return SYSTEMS.map((s) => s.slug).filter((s) => s === slug || cur.includes(s))
    })
  }

  const chooseCrop = (value: string) => {
    const next = crop === value ? null : value
    setCrop(next)
    const sys = CROP_MATCH.find((c) => c.id === next)?.system
    if (sys && !selected.includes(sys)) toggle(sys)
  }

  const recSystem = SYSTEMS.find((s) => s.slug === recommended)

  return (
    <div className="compare" id={id}>
      <div className="compare__controls">
        <fieldset className="compare__field">
          <legend className="mono">01 — Systems to compare</legend>
          <div className="compare__toggles">
            {SYSTEMS.map((s) => {
              const on = selected.includes(s.slug)
              const locked = on && selected.length <= 2
              return (
                <button
                  key={s.slug}
                  type="button"
                  className={`sys-toggle ${on ? 'is-on' : ''}`}
                  aria-pressed={on}
                  aria-describedby={locked ? `${uid}-min` : undefined}
                  onClick={() => toggle(s.slug)}
                >
                  <span className="sys-toggle__box" aria-hidden="true">
                    {on && <Check size={14} strokeWidth={2.2} />}
                  </span>
                  <span className="sys-toggle__text">
                    <span className="mono">{s.code}</span>
                    <span className="sys-toggle__name">{s.name}</span>
                  </span>
                </button>
              )
            })}
          </div>
          <p id={`${uid}-min`} className="compare__hint muted">
            Select at least two systems.
          </p>
        </fieldset>

        <fieldset className="compare__field">
          <legend className="mono">02 — What are you growing?</legend>
          <div className="compare__crops" role="group">
            {CROP_MATCH.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`crop-chip ${crop === c.id ? 'is-on' : ''}`}
                aria-pressed={crop === c.id}
                onClick={() => chooseCrop(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <p className="compare__rec" aria-live="polite">
            {recSystem ? (
              <>
                <span className="mono">Suggested starting point</span>
                <strong>
                  {recSystem.code} {recSystem.name}
                </strong>
              </>
            ) : (
              <span className="muted">Choose a crop group to highlight a suggested starting point.</span>
            )}
          </p>
        </fieldset>
      </div>

      <div className="compare__scroller" role="region" aria-label="Comparison table" tabIndex={0}>
        <table className="compare__table" style={{ ['--cols' as string]: columns.length }}>
          <caption className="sr-only">
            Comparison of {columns.map((c) => c.name).join(', ')} across eight criteria
          </caption>
          <thead>
            <tr>
              <th scope="col" className="compare__corner">
                <span className="mono muted">Criteria</span>
              </th>
              {columns.map((s) => (
                <th key={s.slug} scope="col" className={s.slug === recommended ? 'is-rec' : ''}>
                  <span className="mono compare__code">{s.code}</span>
                  <H className="compare__name">{s.name}</H>
                  {s.slug === recommended && <span className="tag compare__badge">Suggested</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody key={columns.map((c) => c.slug).join('-')}>
            {COMPARISON.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.label}</th>
                {columns.map((s) => {
                  const v = row.values[s.slug]
                  return (
                    <td key={s.slug} className={s.slug === recommended ? 'is-rec' : ''}>
                      {v.level !== undefined && <Meter level={v.level} />}
                      <span>{v.text}</span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">
                <span className="mono muted">Next step</span>
              </th>
              {columns.map((s) => (
                <td key={s.slug} className={s.slug === recommended ? 'is-rec' : ''}>
                  <ButtonLink to={`/quote?system=${s.slug}`} variant={s.slug === recommended ? 'primary' : 'ghost'}>
                    Quote {s.name}
                  </ButtonLink>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="compare__note muted">
        Ratings are qualitative and illustrative. Real system selection depends on site, crop, climate and budget — and is
        confirmed during engineering.
      </p>
    </div>
  )
}
