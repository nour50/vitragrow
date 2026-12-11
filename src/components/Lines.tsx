import { Fragment, type ElementType, type ReactNode } from 'react'

interface LinesProps {
  as?: ElementType
  lines: ReactNode[]
  className?: string
  id?: string
  /** Opt out of the scroll-triggered reveal (e.g. when a parent timeline animates it). */
  noReveal?: boolean
}

/** Headline split into authored lines, each inside a mask for the line reveal. */
export function Lines({ as: Tag = 'h2', lines, className, id, noReveal }: LinesProps) {
  return (
    <Tag className={className} id={id} data-reveal-lines={noReveal ? undefined : ''}>
      {lines.map((line, i) => (
        // The leading space keeps words apart in the text content (search, copy, reader modes).
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="line-mask">
            <span>{line}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
