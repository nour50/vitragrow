/**
 * Page titles and descriptions, shared by the pages (client-side meta) and by
 * scripts/prerender.mjs (static HTML per route). Keep this file free of runtime
 * imports so Node can load it directly.
 */
export type Meta = { title: string; description: string }

export const BRAND = 'VITRAGROW'

export const PAGE_META = {
  '/': {
    title: BRAND,
    description:
      'Precision-engineered greenhouse environments — structure, climate, water, energy and light designed as one. A fictional brand and website concept by Nour.',
  },
  '/solutions': {
    title: 'Greenhouse Solutions',
    description:
      'VITRA 01 Venlo, VITRA 02 Clearspan and VITRA 03 Control — three illustrative greenhouse systems for intensive, flexible and precision growing. Compare them side by side.',
  },
  '/technology': {
    title: 'Engineering Technology',
    description:
      'Explore an interactive greenhouse section: climate control, structure, fertigation, energy, lighting, sensors and ventilation — and how they work together.',
  },
  '/projects': {
    title: 'Concept Projects',
    description:
      'Four fictional demonstration case studies — Desert Horizon, Northern Light, Delta Glass and Pacific Greens — exploring greenhouse engineering for different climates.',
  },
  '/process': {
    title: 'Engineering Process',
    description:
      'Five phases from discovery and feasibility to commissioning and support — how a VITRAGROW greenhouse concept moves from first question to first harvest.',
  },
  '/about': {
    title: 'About',
    description:
      'VITRAGROW is a fictional greenhouse engineering brand — a website design and development concept by Nour. Learn about the brand idea and what it stands for.',
  },
  '/contact': {
    title: 'Contact',
    description: 'Contact the VITRAGROW concept team or start a project brief. Demo mode: messages are not sent or stored.',
  },
  '/quote': {
    title: 'Request a Quote',
    description:
      'Configure a greenhouse project brief in four steps — project type, details, timeline and budget, contact. Demo mode: nothing is sent or stored.',
  },
  '/privacy': {
    title: 'Privacy & Credits',
    description:
      'How the VITRAGROW concept site handles form data (it does not collect it in demo mode), plus photography and asset credits.',
  },
} satisfies Record<string, Meta>

export const NOT_FOUND_META: Meta = {
  title: 'Page not found',
  description: 'This page does not exist on the VITRAGROW concept site.',
}

export function systemMeta(s: { code: string; name: string; summary: string }): Meta {
  return {
    title: `${s.code} ${s.name}`,
    description: `${s.code} ${s.name}: ${s.summary} Illustrative specifications, configurations and suitable crops.`,
  }
}

export function projectMeta(p: { name: string; location: string; application: string; focus: string }): Meta {
  return {
    title: `${p.name} — Concept Case Study`,
    description: `${p.name} (${p.location}) — a fictional VITRAGROW demonstration project: ${p.application.toLowerCase()}, focused on ${p.focus.toLowerCase()}.`,
  }
}

/** The document title as shown in the tab. */
export function fullTitle(title: string) {
  return title === BRAND ? `${BRAND} — Advanced Greenhouse Engineering (Concept)` : `${title} — ${BRAND}`
}
