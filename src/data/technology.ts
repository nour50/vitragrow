import type { ImageKey } from './images'

export interface TechSystem {
  id: string
  n: string
  title: string
  kicker: string
  summary: string
  body: string
  points: string[]
  /** Hotspot coordinates in the 1200 × 640 section drawing. */
  x: number
  y: number
  image: ImageKey
}

export const TECH: TechSystem[] = [
  {
    id: 'climate',
    n: '01',
    title: 'Climate control',
    kicker: 'Air · Temperature · Humidity',
    summary: 'A climate computer coordinates heating, cooling, vents and screens toward the grower\'s targets.',
    body: 'Climate control is the conductor of the greenhouse. It reads conditions inside and outside, then balances heating, ventilation, screening and, where specified, air handling units to keep temperature, humidity and CO₂ close to the crop\'s needs.',
    points: ['Temperature and humidity strategy', 'CO₂ dosing coordination', 'Air circulation and distribution', 'Grower-defined set points'],
    x: 1126,
    y: 498,
    image: 'interior-golden',
  },
  {
    id: 'structure',
    n: '02',
    title: 'Structural engineering',
    kicker: 'Steel · Glass · Loads',
    summary: 'Columns, trusses and gutters carry the roof, the crop and the technology — while casting as little shadow as possible.',
    body: 'The structure does more than stand up. It carries crop wires, screens, lamps and pipework, resists wind and snow, and does all of this with slender members that keep light on the plants. Structural design is checked against local codes by licensed engineers on every real project.',
    points: ['Column, truss and gutter design', 'Wind, snow and crop loads', 'Foundation coordination', 'Slender profiles for light'],
    x: 488,
    y: 270,
    image: 'roof-underside',
  },
  {
    id: 'irrigation',
    n: '03',
    title: 'Irrigation & fertigation',
    kicker: 'Water · Nutrients · Recirculation',
    summary: 'A fertigation unit mixes water and nutrients and delivers them precisely to each zone.',
    body: 'Fertigation prepares the nutrient solution, measures it and distributes it through drip lines, gutters or hydroponic channels. Drain water can be collected, disinfected and reused, turning irrigation into a managed loop rather than a single pass.',
    points: ['Nutrient dosing and mixing', 'Zoned drip and channel delivery', 'Drain collection and disinfection', 'Water quality monitoring'],
    x: 192,
    y: 500,
    image: 'hydro-gutters',
  },
  {
    id: 'energy',
    n: '04',
    title: 'Energy management',
    kicker: 'Heat · Storage · Efficiency',
    summary: 'Heat buffers, screens and smart scheduling help the facility use energy deliberately.',
    body: 'Greenhouses gain and lose heat constantly. Energy management captures heat when it is available, stores it in buffer tanks, distributes it through pipe rails and holds it in with screens — scheduling everything against weather and energy prices.',
    points: ['Heat buffer storage', 'Pipe-rail heating distribution', 'Energy and blackout screens', 'Weather-aware scheduling'],
    x: 75,
    y: 452,
    image: 'venlo-sunrise',
  },
  {
    id: 'lighting',
    n: '05',
    title: 'Supplemental lighting',
    kicker: 'LED · Spectrum · Zoning',
    summary: 'Integrated lamps extend the growing day when natural light is not enough.',
    body: 'In darker seasons and northern latitudes, supplemental lighting keeps production steady. Fixtures, cabling and drivers are integrated with the structure so they cast minimal shadow, and zoned control lets light follow the crop stage.',
    points: ['Fixture layout and uniformity', 'Structural integration', 'Zoned dimming', 'Heat and screen coordination'],
    x: 620,
    y: 316,
    image: 'interior-growlights',
  },
  {
    id: 'sensors',
    n: '06',
    title: 'Environmental sensors',
    kicker: 'Measure · Record · Learn',
    summary: 'Distributed sensors describe the climate the crop actually experiences.',
    body: 'Measuring boxes, substrate sensors and outdoor weather stations provide the data every other system relies on. More measurement points at more heights give a more honest picture of the growing environment — and a record to learn from.',
    points: ['Temperature, humidity, CO₂, light', 'Substrate moisture and EC', 'Outdoor weather station', 'Historical data and alerts'],
    x: 820,
    y: 412,
    image: 'lettuce-top',
  },
  {
    id: 'ventilation',
    n: '07',
    title: 'Ventilation systems',
    kicker: 'Vents · Airflow · Exchange',
    summary: 'Continuous roof vents exchange air and release surplus heat and humidity.',
    body: 'Natural ventilation through continuous roof vents is the greenhouse\'s primary way to shed heat and moisture. Vent opening is controlled in steps, by wind direction and speed, and can be combined with insect screens and mechanical air movement.',
    points: ['Continuous ridge vents', 'Wind-side and lee-side control', 'Insect screening', 'Horizontal air circulation'],
    x: 900,
    y: 186,
    image: 'roofline-overcast',
  },
]
