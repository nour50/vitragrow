import type { ImageKey } from './images'

export const NAV = [
  { label: 'Solutions', to: '/solutions' },
  { label: 'Technology', to: '/technology' },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Process', to: '/process' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

export const DISCLOSURE =
  'VITRAGROW is an independent website design and development concept created by Nour. All company information, project examples, and product systems are illustrative.'

export interface Phase {
  n: string
  title: string
  short: string
  body: string
  deliverables: string[]
  image: ImageKey
  duration: string
}

export const PHASES: Phase[] = [
  {
    n: '01',
    title: 'Discovery & Feasibility',
    short: 'Discovery',
    body: 'Understanding the client\'s growing objectives, site conditions, climate, operational requirements, and project constraints.',
    deliverables: ['Growing objectives brief', 'Site and climate review', 'Feasibility framework', 'Preliminary scope'],
    image: 'aerial-fields',
    duration: 'Typically weeks',
  },
  {
    n: '02',
    title: 'Engineering & Design',
    short: 'Engineering',
    body: 'Developing an integrated greenhouse concept tailored to structural, environmental, and operational needs.',
    deliverables: ['Integrated concept design', 'Structural and systems model', 'Climate strategy', 'Layout and logistics plan'],
    image: 'sawtooth-detail',
    duration: 'Typically months',
  },
  {
    n: '03',
    title: 'Manufacturing & Preparation',
    short: 'Manufacturing',
    body: 'Coordinating structural components, technical systems, materials, and project logistics.',
    deliverables: ['Component specification', 'Procurement coordination', 'Logistics schedule', 'Site preparation plan'],
    image: 'roof-underside',
    duration: 'Project dependent',
  },
  {
    n: '04',
    title: 'Construction & Integration',
    short: 'Construction',
    body: 'Assembling the greenhouse and integrating its essential growing infrastructure.',
    deliverables: ['Structure assembly', 'Glazing and covering', 'Systems installation', 'Integration checks'],
    image: 'frame-field',
    duration: 'Project dependent',
  },
  {
    n: '05',
    title: 'Commissioning & Support',
    short: 'Commissioning',
    body: 'Testing systems, preparing the facility for operation, and supporting ongoing development.',
    deliverables: ['System testing', 'Operator handover', 'Documentation', 'Ongoing support options'],
    image: 'venlo-night',
    duration: 'Ongoing',
  },
]

export const SUSTAINABILITY = [
  {
    n: 'S.01',
    title: 'Efficient water management',
    body: 'Recirculating irrigation, drain collection and monitoring treat water as a closed loop wherever the crop allows.',
  },
  {
    n: 'S.02',
    title: 'Climate-responsive design',
    body: 'Orientation, glazing, screens and ventilation are chosen for the local climate instead of copied from elsewhere.',
  },
  {
    n: 'S.03',
    title: 'Energy-conscious environments',
    body: 'Heat storage, screening and scheduling help a facility use energy deliberately rather than continuously.',
  },
  {
    n: 'S.04',
    title: 'Responsible material selection',
    body: 'Durable steel and glass, specified for long service life and designed to be maintained, repaired and reused.',
  },
  {
    n: 'S.05',
    title: 'Precision resource management',
    body: 'Measurement turns water, nutrients, heat and light into quantities that can be planned and adjusted.',
  },
  {
    n: 'S.06',
    title: 'Long-term operational efficiency',
    body: 'Maintenance access, upgrade paths and modular expansion are designed in from the start.',
  },
]

export const REGIONS = [
  { id: 'na', name: 'North America', lon: -98, lat: 39, note: 'Cold winters to desert heat' },
  { id: 'eu', name: 'Europe', lon: 6, lat: 51, note: 'Maritime light, dense horticulture' },
  { id: 'me', name: 'Middle East', lon: 47, lat: 25, note: 'Heat, radiation and water scarcity' },
  { id: 'ap', name: 'Asia-Pacific', lon: 135, lat: -8, note: 'Humid tropics to temperate south' },
] as const

/** Equirectangular projection matching src/data/worldDots.ts */
export const project = (lon: number, lat: number) => ({
  x: ((lon + 180) / 360) * 1000,
  y: ((76 - lat) / 132) * 366.7,
})
