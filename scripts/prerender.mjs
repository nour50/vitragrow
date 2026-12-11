/**
 * Post-build step for static hosting (GitHub Pages or any static host).
 *
 * - Writes dist/<route>/index.html for every known route, each with its own
 *   <title>, description and Open Graph tags, so deep links return 200 with
 *   correct metadata before JavaScript runs.
 * - Writes dist/404.html (SPA fallback for unknown URLs, marked noindex).
 * - Writes robots.txt always, and sitemap.xml + canonical URLs only when
 *   VITE_SITE_URL is set (no URL is invented).
 *
 * Run automatically by `npm run build`.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { PAGE_META, NOT_FOUND_META, systemMeta, projectMeta, fullTitle } from '../src/data/meta.ts'
import { SYSTEMS } from '../src/data/systems.ts'
import { PROJECTS } from '../src/data/projects.ts'

const DIST = new URL('../dist/', import.meta.url).pathname
const SITE_URL = (process.env.VITE_SITE_URL || '').replace(/\/+$/, '')

const routes = [
  ...Object.entries(PAGE_META).map(([path, meta]) => ({ path, meta })),
  ...SYSTEMS.map((s) => ({ path: `/solutions/${s.slug}`, meta: systemMeta(s) })),
  ...PROJECTS.map((p) => ({ path: `/projects/${p.slug}`, meta: projectMeta(p) })),
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const urlFor = (path) => `${SITE_URL}${path === '/' ? '/' : `${path}/`}`

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: pattern not found in index.html: ${pattern}`)
  return html.replace(pattern, replacement)
}

function render(template, { path, meta }, { noindex = false } = {}) {
  const title = esc(fullTitle(meta.title))
  const desc = esc(meta.description)
  let html = template
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`)
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`)
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`)
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}" />`)

  const extra = []
  if (noindex) extra.push('<meta name="robots" content="noindex" />')
  if (SITE_URL && !noindex) {
    extra.push(`<link rel="canonical" href="${urlFor(path)}" />`, `<meta property="og:url" content="${urlFor(path)}" />`)
  }
  if (SITE_URL) html = html.replace(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${SITE_URL}/og-image.jpg"`)
  if (extra.length) html = html.replace('</head>', `    ${extra.join('\n    ')}\n  </head>`)
  return html
}

const template = await readFile(join(DIST, 'index.html'), 'utf8')

for (const route of routes) {
  const html = render(template, route)
  const dir = route.path === '/' ? DIST : join(DIST, route.path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), html)
}
await writeFile(join(DIST, '404.html'), render(template, { path: '/404', meta: NOT_FOUND_META }, { noindex: true }))

const robots = ['User-agent: *', 'Allow: /']
if (SITE_URL) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = routes
    .map((r) => `  <url><loc>${urlFor(r.path)}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')
  await writeFile(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  robots.push(`Sitemap: ${SITE_URL}/sitemap.xml`)
}
await writeFile(join(DIST, 'robots.txt'), robots.join('\n') + '\n')

console.log(
  `prerender: ${routes.length} routes + 404.html, robots.txt${SITE_URL ? `, sitemap.xml (${SITE_URL})` : ' (no VITE_SITE_URL: sitemap and canonical skipped)'}`,
)
