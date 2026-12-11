import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { ImageKey } from '../data/images'
import { Img } from './Img'
import { Lines } from './Lines'

interface Crumb {
  label: string
  to?: string
}

interface Props {
  theme?: 'dark' | 'light' | 'forest' | 'stone'
  crumbs?: Crumb[]
  eyebrow: string
  lines: ReactNode[]
  intro?: ReactNode
  meta?: ReactNode
  image?: ImageKey
  imagePosition?: string
  id?: string
}

/** Editorial page opener: breadcrumb, large set headline, offset intro, optional wide plate. */
export function PageHero({ theme = 'dark', crumbs, eyebrow, lines, intro, meta, image, imagePosition, id = 'page-title' }: Props) {
  return (
    <section className={`phero theme-${theme}`} aria-labelledby={id}>
      <div className="wrap">
        <div className="phero__grid">
          <div className="phero__crumbs">
            {crumbs && (
              <nav aria-label="Breadcrumb">
                <ol role="list" className="crumbs mono">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  {crumbs.map((c) => (
                    <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
                  ))}
                </ol>
              </nav>
            )}
            <p className="eyebrow">{eyebrow}</p>
          </div>
          <Lines as="h1" id={id} className="h1 phero__title" lines={lines} />
          {intro && (
            <div className="phero__intro lead muted" data-reveal>
              {intro}
            </div>
          )}
          {meta && (
            <div className="phero__meta" data-reveal>
              {meta}
            </div>
          )}
        </div>
        {image && (
          <div className="phero__media" data-mask>
            <div data-parallax="10" style={{ height: '100%' }}>
              <Img name={image} priority sizes="(min-width: 1680px) 1600px, 100vw" position={imagePosition} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
