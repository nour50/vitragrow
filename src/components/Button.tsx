import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

type Variant = 'primary' | 'ghost' | 'text'

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
  icon?: boolean
  onClick?: () => void
}

/**
 * The signature VITRAGROW control: a squared bar with a sliding fill and an
 * arrow cell. Text variants underline from the left.
 */
export function ButtonLink({ to, children, variant = 'primary', className = '', icon = true, onClick }: ButtonLinkProps) {
  return (
    <Link to={to} className={`btn btn--${variant} ${className}`} onClick={onClick}>
      <span className="btn__label">{children}</span>
      {icon && (
        <span className="btn__icon" aria-hidden="true">
          <ArrowUpRight size={16} strokeWidth={1.6} />
        </span>
      )}
    </Link>
  )
}
