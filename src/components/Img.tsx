import type { CSSProperties } from 'react'
import { IMAGES, IMAGE_WIDTHS, type ImageKey } from '../data/images'
import { asset } from '../lib/asset'

interface ImgProps {
  name: ImageKey
  sizes?: string
  alt?: string
  /** Load immediately with high priority (above-the-fold media). */
  priority?: boolean
  className?: string
  style?: CSSProperties
  /** CSS object-position, e.g. "50% 30%". */
  position?: string
}

export function Img({ name, sizes = '100vw', alt, priority = false, className, style, position }: ImgProps) {
  const meta = IMAGES[name]
  const srcSet = IMAGE_WIDTHS.map((w) => `${asset(`images/${name}-${w}.webp`)} ${w}w`).join(', ')
  return (
    <img
      className={className}
      src={asset(`images/${name}-1600.webp`)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt ?? meta.alt}
      width={meta.width}
      height={meta.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ objectPosition: position, ...style }}
    />
  )
}
