import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_URL, asset } from './asset'
import { fullTitle } from '../data/meta'
import { useHeaderTone, type HeaderTone } from './tone'

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

interface PageMeta {
  title: string
  description: string
  /** Colour behind the transparent header at the top of the page. */
  tone?: HeaderTone
  /** Keep the page out of search results (404). */
  noindex?: boolean
}

/** Per-page title, description, Open Graph tags and canonical URL. */
export function usePageMeta({ title, description, tone = 'over-dark', noindex = false }: PageMeta) {
  const { setTone } = useHeaderTone()
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    setTone(tone)
  }, [tone, setTone])

  useEffect(() => {
    const full = fullTitle(title)
    document.title = full
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', full)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    const robots = document.head.querySelector('meta[name="robots"]')
    if (noindex) {
      if (!robots) setMeta('meta[name="robots"]', 'name', 'robots', 'noindex')
      document.head.querySelector('link[rel="canonical"]')?.remove()
      document.head.querySelector('meta[property="og:url"]')?.remove()
      return
    }
    robots?.remove()
    if (SITE_URL) {
      const url = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/?$/, '/')}`
      setMeta('meta[property="og:url"]', 'property', 'og:url', url)
      setMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE_URL}/og-image.jpg`)
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = url
    } else {
      setMeta('meta[property="og:image"]', 'property', 'og:image', asset('og-image.jpg'))
    }
  }, [title, description, pathname, noindex])
}
