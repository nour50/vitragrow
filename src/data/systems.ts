import type { ImageKey } from './images'

/**
 * Greenhouse system lineup. All figures are ILLUSTRATIVE design targets for a
 * fictional brand — not tested, certified or guaranteed values.
 */
export type SystemSlug = 'venlo' | 'clearspan' | 'control'

export interface SpecRow {
  label: string
  value: string
}

export interface Feature {
  title: string
  body: string
}

export interface GreenhouseSystem {
  slug: SystemSlug
  code: string
  index: string
  name: string
  tagline: string
  summary: string
  description: string[]
  hero: ImageKey
  gallery: ImageKey[]
  crops: string[]
  highlights: string[]
  specs: SpecRow[]
  features: Feature[]
  configurations: { name: string; detail: string }[]
}

export const SYSTEMS: GreenhouseSystem[] = [
  {
    slug: 'venlo',
    code: 'VITRA 01',
    index: '01',
    name: 'Venlo',
    tagline: 'High-light glass for intensive cultivation.',
    summary:
      'High-performance glass greenhouse systems for intensive commercial cultivation, built around a light, repeatable multi-span roof.',
    description: [
      'VENLO takes the multi-span glass greenhouse — the most proven typology in intensive horticulture — and treats it as a precision instrument. Narrow-profile steel, slender glazing bars and a repeatable roof geometry keep shading to a minimum, so the crop receives as much daylight as the site allows.',
      'Every bay is designed together with its climate, irrigation and energy infrastructure, so heating rails, screens, vents and crop wires arrive as one coordinated system rather than a set of add-ons.',
    ],
    hero: 'venlo-glow',
    gallery: ['venlo-sunrise', 'roofline-overcast', 'tomato-rows', 'venlo-mono'],
    crops: ['Tomatoes', 'Peppers', 'Cucumbers', 'High-value vegetables'],
    highlights: ['Glass covering', 'Modular steel structure', 'High light transmission', 'Integrated climate technology', 'Scalable commercial configurations'],
    specs: [
      { label: 'Structure', value: 'Multi-span steel, modular bays' },
      { label: 'Covering', value: 'Horticultural float or diffuse glass' },
      { label: 'Span options', value: '8.0 / 9.6 / 12.0 m (illustrative)' },
      { label: 'Gutter height', value: '6.0 – 8.0 m (illustrative)' },
      { label: 'Ventilation', value: 'Alternating continuous roof vents' },
      { label: 'Screens', value: 'Energy and shade screen ready' },
      { label: 'Crop support', value: 'High-wire and gutter systems' },
    ],
    features: [
      {
        title: 'Light-first geometry',
        body: 'Slender trusses, narrow gutters and coordinated cable routing are planned to reduce shadow on the crop canopy.',
      },
      {
        title: 'Engineered as a system',
        body: 'Heating rails, irrigation, screens and lighting are coordinated in the structural model from the first design stage.',
      },
      {
        title: 'Repeatable expansion',
        body: 'A modular bay grid lets a facility grow phase by phase without redesigning the original structure.',
      },
    ],
    configurations: [
      { name: 'Production', detail: 'Tall gutter, high-wire crops, full climate package' },
      { name: 'Propagation', detail: 'Lower gutter, benching or floor heating, intensive irrigation' },
      { name: 'Hybrid lit', detail: 'Supplemental lighting structure designed into the trusses' },
    ],
  },
  {
    slug: 'clearspan',
    code: 'VITRA 02',
    index: '02',
    name: 'Clearspan',
    tagline: 'Wide spans. Open floors. Total flexibility.',
    summary:
      'Flexible, large-span greenhouse systems engineered for operational versatility, with column-free interiors that adapt as the business evolves.',
    description: [
      'CLEARSPAN removes the interior columns that constrain logistics. Wide structural spans open the floor to mobile benches, automated transport and changing crop layouts — a structure that adapts to the operation instead of the other way around.',
      'Coverings are selected per project: glass, polycarbonate or film can be specified to balance light, insulation and budget against the crop and the local climate.',
    ],
    hero: 'tunnel-lettuce',
    gallery: ['hydro-gutters', 'roof-underside', 'glasshouse-sunset', 'glass-bluesky'],
    crops: ['Nursery stock', 'Ornamentals', 'Bedding plants', 'Diversified production'],
    highlights: ['Wide-span structural design', 'Flexible interior configurations', 'Advanced ventilation', 'Modular expansion', 'Multiple covering options'],
    specs: [
      { label: 'Structure', value: 'Wide-span trussed steel arches' },
      { label: 'Covering', value: 'Glass, polycarbonate or double film' },
      { label: 'Span options', value: '12 – 24 m clear (illustrative)' },
      { label: 'Gutter height', value: '4.5 – 6.5 m (illustrative)' },
      { label: 'Ventilation', value: 'Roof and side ventilation, optional fans' },
      { label: 'Floor', value: 'Column-free, logistics-ready' },
      { label: 'Expansion', value: 'Lengthwise and multi-bay' },
    ],
    features: [
      {
        title: 'Column-free logistics',
        body: 'Wide spans keep the growing floor open for rolling benches, carts and automated internal transport.',
      },
      {
        title: 'Covering by design',
        body: 'Glass, polycarbonate or film are compared per project for light, insulation, maintenance and budget.',
      },
      {
        title: 'Climate for many crops',
        body: 'Zoned ventilation and screening allow different crops to share one structure.',
      },
    ],
    configurations: [
      { name: 'Nursery', detail: 'Rolling benches, overhead irrigation, shade screens' },
      { name: 'Retail grower', detail: 'Mixed zones, open floor plan, flexible covering' },
      { name: 'Diversified', detail: 'Zoned climate for multiple concurrent crops' },
    ],
  },
  {
    slug: 'control',
    code: 'VITRA 03',
    index: '03',
    name: 'Control',
    tagline: 'Precision environments, measured continuously.',
    summary:
      'Advanced controlled environment greenhouse systems engineered for precision growing — where climate, water and light are managed as data.',
    description: [
      'CONTROL is designed for operations where consistency matters most. A sealed or semi-closed envelope, layered sensing and integrated lighting let growers hold tight climate set points and repeat results crop after crop.',
      'The structure, technical systems and control software are specified as one package, with an open data layer so the facility can connect to the grower\'s preferred analytics and management tools.',
    ],
    hero: 'interior-growlights',
    gallery: ['hydro-rows', 'vertical-led', 'lettuce-top', 'roof-dusk'],
    crops: ['Hydroponic leafy greens', 'Herbs', 'Microgreens', 'Research & trials'],
    highlights: ['Automated climate management', 'Intelligent irrigation', 'Integrated lighting', 'Environmental monitoring', 'Data-driven operation'],
    specs: [
      { label: 'Structure', value: 'Glass multi-span, sealed envelope option' },
      { label: 'Covering', value: 'Diffuse glass, insulated end walls' },
      { label: 'Climate', value: 'Semi-closed air handling (option)' },
      { label: 'Lighting', value: 'Integrated LED, zoned dimming' },
      { label: 'Irrigation', value: 'Recirculating hydroponic (NFT / DWC)' },
      { label: 'Sensing', value: 'Distributed climate and substrate sensors' },
      { label: 'Data', value: 'Open interface for growers\' platforms' },
    ],
    features: [
      {
        title: 'Closed-loop water',
        body: 'Recirculating irrigation with filtration and dosing keeps water and nutrients inside the system.',
      },
      {
        title: 'Layered sensing',
        body: 'Measurement points across zones and heights describe the real climate the crop experiences.',
      },
      {
        title: 'Repeatable results',
        body: 'Recipes for climate, light and irrigation can be stored, compared and refined over time.',
      },
    ],
    configurations: [
      { name: 'Leafy greens', detail: 'Deep-water or NFT channels, high plant density' },
      { name: 'Research', detail: 'Independent compartments with separate climate control' },
      { name: 'Year-round', detail: 'Full LED coverage and semi-closed climate' },
    ],
  },
]

export const getSystem = (slug?: string) => SYSTEMS.find((s) => s.slug === slug)

/* ---------------------------------------------------------------- Compare */

export type Level = 0 | 1 | 2 | 3

export interface CompareCriterion {
  id: string
  label: string
  /** Qualitative rating used for the visual indicator (illustrative). */
  values: Record<SystemSlug, { text: string; level?: Level }>
}

export const COMPARISON: CompareCriterion[] = [
  {
    id: 'structure',
    label: 'Structural configuration',
    values: {
      venlo: { text: 'Multi-span steel with modular 4–5 m bays and slender trusses' },
      clearspan: { text: 'Wide-span trussed arches, column-free interior' },
      control: { text: 'Multi-span steel with sealed-envelope detailing' },
    },
  },
  {
    id: 'covering',
    label: 'Covering material',
    values: {
      venlo: { text: 'Horticultural float or diffuse glass' },
      clearspan: { text: 'Glass, polycarbonate or double film' },
      control: { text: 'Diffuse glass with insulated end walls' },
    },
  },
  {
    id: 'crops',
    label: 'Suitable crop types',
    values: {
      venlo: { text: 'Tomatoes, peppers, cucumbers, high-wire vegetables' },
      clearspan: { text: 'Nursery stock, ornamentals, bedding plants, mixed crops' },
      control: { text: 'Leafy greens, herbs, microgreens, research crops' },
    },
  },
  {
    id: 'climate',
    label: 'Climate control options',
    values: {
      venlo: { text: 'Roof vents, screens, pipe-rail heating, optional cooling', level: 2 },
      clearspan: { text: 'Roof and side vents, screens, optional fans and heating', level: 1 },
      control: { text: 'Semi-closed air handling with full climate computer', level: 3 },
    },
  },
  {
    id: 'automation',
    label: 'Automation capabilities',
    values: {
      venlo: { text: 'Climate computer, automated irrigation and screens', level: 2 },
      clearspan: { text: 'Scalable: from manual zones to automated benches', level: 1 },
      control: { text: 'Integrated sensing, recipes, open data interface', level: 3 },
    },
  },
  {
    id: 'expansion',
    label: 'Expansion possibilities',
    values: {
      venlo: { text: 'Repeatable bays — extend in width and length', level: 3 },
      clearspan: { text: 'Extend lengthwise or add parallel spans', level: 3 },
      control: { text: 'Compartment by compartment, systems sized ahead', level: 2 },
    },
  },
  {
    id: 'applications',
    label: 'Typical applications',
    values: {
      venlo: { text: 'Large-scale commercial vegetable production' },
      clearspan: { text: 'Nurseries, ornamentals and diversified growers' },
      control: { text: 'Hydroponic operations, research and trial facilities' },
    },
  },
  {
    id: 'maintenance',
    label: 'Maintenance considerations',
    values: {
      venlo: { text: 'Glass cleaning, vent drive and screen inspections' },
      clearspan: { text: 'Covering-dependent; film needs periodic replacement' },
      control: { text: 'Sensor calibration, filtration and lighting service' },
    },
  },
]

export const LEVEL_LABEL: Record<Level, string> = {
  0: 'Not applicable',
  1: 'Standard',
  2: 'Advanced',
  3: 'Extensive',
}

/** Simple "what are you growing?" helper used by the comparison tool. */
export const CROP_MATCH: { id: string; label: string; system: SystemSlug }[] = [
  { id: 'vine', label: 'Tomatoes, peppers, cucumbers', system: 'venlo' },
  { id: 'ornamental', label: 'Ornamentals & nursery', system: 'clearspan' },
  { id: 'mixed', label: 'Mixed / changing crops', system: 'clearspan' },
  { id: 'leafy', label: 'Leafy greens & herbs', system: 'control' },
  { id: 'research', label: 'Research & trials', system: 'control' },
]
