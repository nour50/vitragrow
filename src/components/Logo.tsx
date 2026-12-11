interface LogoProps {
  className?: string
  /** Render the mark only (no wordmark). */
  markOnly?: boolean
  title?: string
}

/**
 * VITRAGROW mark: two Venlo roof peaks over a single structural column —
 * the greenhouse section reduced to its essential lines. The column is the
 * only accent element. Inherits currentColor for light and dark backgrounds.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 28" aria-hidden="true" focusable="false">
      <path d="M2 26V12.5L9 4l7 8.5L23 4l7 8.5V26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="miter" />
      <path d="M16 12.5V26" stroke="var(--logo-accent, #B9EF70)" strokeWidth="2.2" />
      <path d="M0 26.5h32" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  )
}

export function Logo({ className = '', markOnly = false, title = 'VITRAGROW' }: LogoProps) {
  return (
    <span className={`logo ${className}`} role="img" aria-label={title}>
      <LogoMark className="logo__mark" />
      {!markOnly && (
        <span className="logo__word" aria-hidden="true">
          <span className="logo__vitra">VITRA</span>
          <span className="logo__grow">GROW</span>
        </span>
      )}
    </span>
  )
}
