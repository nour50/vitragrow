import type { ImageKey } from './images'
import type { SystemSlug } from './systems'

/**
 * FICTIONAL demonstration projects. None of these were built; there is no client,
 * no site and no measured result. Photography shows unrelated real facilities.
 */
export type Region = 'North America' | 'Europe'

export interface ConceptProject {
  slug: string
  index: string
  code: string
  name: string
  location: string
  region: Region
  coords: string
  application: string
  focus: string
  system: SystemSlug
  hero: ImageKey
  cover: ImageKey
  gallery: ImageKey[]
  lede: string
  context: { label: string; value: string }[]
  challenges: { title: string; body: string }[]
  solution: string[]
  narrative: string[]
  highlights: { label: string; body: string }[]
}

export const PROJECTS: ConceptProject[] = [
  {
    slug: 'desert-horizon',
    index: '01',
    code: 'VG-C-01 / DH',
    name: 'Desert Horizon',
    location: 'Arizona, USA',
    region: 'North America',
    coords: '33.4° N  112.0° W',
    application: 'Climate-controlled tomato production',
    focus: 'High-temperature environmental management',
    system: 'venlo',
    hero: 'rows-golden',
    cover: 'tomato-highwire',
    gallery: ['tomato-highwire', 'roof-underside', 'venlo-sunrise'],
    lede:
      'A concept study for growing vine tomatoes where summer heat, intense radiation and scarce water define every engineering decision.',
    context: [
      { label: 'Climate driver', value: 'Extreme summer heat, high solar load' },
      { label: 'Resource constraint', value: 'Limited water availability' },
      { label: 'Crop', value: 'High-wire vine tomatoes' },
    ],
    challenges: [
      {
        title: 'Shedding heat',
        body: 'In a hot, dry climate the greenhouse must reject heat for much of the year without stressing the crop or the water supply.',
      },
      {
        title: 'Controlling radiation',
        body: 'Intense direct sunlight needs to be diffused and moderated so the canopy receives usable light without scorching.',
      },
      {
        title: 'Every litre counts',
        body: 'Evaporative cooling and irrigation compete for the same limited water, so both must be planned together.',
      },
    ],
    solution: [
      'The concept pairs a VITRA 01 VENLO structure with diffuse glass and a retractable shade screen, so light can be tuned through the day rather than simply blocked.',
      'A pad-and-fan or fogging cooling strategy is coordinated with the irrigation plan and drain-water recirculation, treating water as one budget across the whole facility.',
    ],
    narrative: [
      'Desert Horizon starts with a question rather than a structure: how should a glass greenhouse behave on a day when the outside air is hotter than the crop can tolerate? The answer shapes the roof, the screens, the cooling and even the orientation of the bays.',
      'The study explores a taller gutter height to give hot air room to stratify above the canopy, alongside screens that can close partially to diffuse light while keeping vents working. Cooling and irrigation draw on a shared, monitored water budget.',
      'The result is a design direction, not a finished facility: a framework for discussing how a commercial tomato operation might be engineered for a desert climate.',
    ],
    highlights: [
      { label: 'Diffuse glazing', body: 'Spreads incoming radiation deeper into the canopy.' },
      { label: 'Taller gutter', body: 'Creates a buffer volume for warm air above the crop.' },
      { label: 'Shared water budget', body: 'Cooling and irrigation planned as one system.' },
      { label: 'Recirculation', body: 'Drain water collected, filtered and reused.' },
    ],
  },
  {
    slug: 'northern-light',
    index: '02',
    code: 'VG-C-02 / NL',
    name: 'Northern Light',
    location: 'Ontario, Canada',
    region: 'North America',
    coords: '43.7° N  79.4° W',
    application: 'Year-round commercial vegetable production',
    focus: 'Supplemental lighting and cold-weather design',
    system: 'control',
    hero: 'venlo-night',
    cover: 'interior-growlights',
    gallery: ['interior-growlights', 'roof-dusk', 'greenhouses-dusk'],
    lede:
      'A concept for harvesting through the darkest months — where short days, snow loads and cold nights shape the building.',
    context: [
      { label: 'Climate driver', value: 'Long, cold winters with short days' },
      { label: 'Structural load', value: 'Snow and wind' },
      { label: 'Crop', value: 'Year-round vegetables' },
    ],
    challenges: [
      {
        title: 'Light in winter',
        body: 'Natural daylight falls far short of crop demand for months, so supplemental lighting becomes core infrastructure.',
      },
      {
        title: 'Holding heat',
        body: 'Cold nights make heat retention and screening as important as heat generation.',
      },
      {
        title: 'Snow on glass',
        body: 'Roof geometry and structure must manage snow loads while keeping shading from the frame to a minimum.',
      },
    ],
    solution: [
      'The concept builds on VITRA 03 CONTROL with a lighting grid designed into the trusses from day one, zoned so light can follow crop stage and energy pricing.',
      'Double energy screens, insulated perimeter walls and a heat-buffer strategy aim to keep the warmth generated by lamps and heating inside the building.',
    ],
    narrative: [
      'At northern latitudes a greenhouse becomes as much a lighting project as a structural one. Northern Light treats lamps, cabling, heat from the fixtures and the screens that contain it as one design problem.',
      'The structural concept is checked against snow and wind scenarios early, so truss dimensions, gutter shape and lighting supports work together rather than competing for the same space and the same sunlight.',
      'This is an illustrative case study intended to show how a year-round facility in a cold climate could be approached.',
    ],
    highlights: [
      { label: 'Lighting grid', body: 'Fixtures, cabling and supports integrated in the trusses.' },
      { label: 'Double screens', body: 'Layered screens retain heat during cold nights.' },
      { label: 'Snow-aware roof', body: 'Geometry and structure planned for winter loads.' },
      { label: 'Zoned dimming', body: 'Light adjusted by crop stage and time of day.' },
    ],
  },
  {
    slug: 'delta-glass',
    index: '03',
    code: 'VG-C-03 / DG',
    name: 'Delta Glass',
    location: 'Netherlands',
    region: 'Europe',
    coords: '52.0° N  4.3° E',
    application: 'High-tech hydroponic cultivation',
    focus: 'Integrated greenhouse systems',
    system: 'venlo',
    hero: 'venlo-mono',
    cover: 'sawtooth-detail',
    gallery: ['roofline-overcast', 'hydro-gutters', 'venlo-glow'],
    lede:
      'A study in integration: one model coordinating structure, water, climate, energy and data in a dense, high-tech horticultural landscape.',
    context: [
      { label: 'Climate driver', value: 'Mild maritime, variable light' },
      { label: 'Site constraint', value: 'Dense, valuable land' },
      { label: 'Crop', value: 'Hydroponic vegetables' },
    ],
    challenges: [
      {
        title: 'Space is scarce',
        body: 'Every square metre must be productive, so technical rooms, logistics and growing areas compete for the same footprint.',
      },
      {
        title: 'Many systems, one building',
        body: 'Heating, cooling, screens, irrigation, lighting and data each have their own requirements and routes.',
      },
      {
        title: 'Changeable light',
        body: 'Cloudy maritime weather means light levels change quickly through the day.',
      },
    ],
    solution: [
      'Delta Glass uses VITRA 01 VENLO as a framework for a fully coordinated technical model, with every pipe, cable tray and duct given a defined zone in the section.',
      'A central climate and fertigation room feeds all compartments, and the control layer reacts to changing light with screens and lighting.',
    ],
    narrative: [
      'In the most technologically mature growing regions, the difference between facilities is rarely one product. It is how well everything fits together. Delta Glass explores that idea of integration as a design discipline.',
      'The concept organises the greenhouse section into clear technical zones — crop, heating, irrigation, screen, lighting, ventilation — so installation is predictable and maintenance access is designed rather than improvised.',
      'As with all VITRAGROW case studies, Delta Glass is a fictional demonstration project.',
    ],
    highlights: [
      { label: 'Coordinated section', body: 'Every service routed within a defined zone.' },
      { label: 'Central technical room', body: 'Climate and fertigation serve all compartments.' },
      { label: 'Light-responsive', body: 'Screens and lamps follow changing daylight.' },
      { label: 'Maintenance access', body: 'Service routes planned in the first model.' },
    ],
  },
  {
    slug: 'pacific-greens',
    index: '04',
    code: 'VG-C-04 / PG',
    name: 'Pacific Greens',
    location: 'California, USA',
    region: 'North America',
    coords: '36.7° N  119.8° W',
    application: 'Commercial leafy green production',
    focus: 'Water-efficient controlled environment agriculture',
    system: 'control',
    hero: 'hydro-rows',
    cover: 'lettuce-top',
    gallery: ['hydro-rows', 'tunnel-lettuce', 'glass-bluesky'],
    lede:
      'A concept for high-density leafy greens built around one principle: keep the water in the loop.',
    context: [
      { label: 'Climate driver', value: 'Warm, dry summers' },
      { label: 'Resource constraint', value: 'Water scarcity and regulation' },
      { label: 'Crop', value: 'Lettuce and leafy greens' },
    ],
    challenges: [
      {
        title: 'Water scarcity',
        body: 'Irrigation must be designed for recirculation and careful monitoring rather than single-pass use.',
      },
      {
        title: 'Food safety',
        body: 'Leafy greens demand clean water handling, hygienic surfaces and controlled access.',
      },
      {
        title: 'Throughput',
        body: 'Short crop cycles require efficient logistics from seeding to harvest.',
      },
    ],
    solution: [
      'The concept applies VITRA 03 CONTROL with deep-water hydroponic channels, a recirculating nutrient loop with filtration, and monitoring at each stage of the water cycle.',
      'A linear layout moves crops from propagation to harvest in one direction, supporting hygiene and predictable throughput.',
    ],
    narrative: [
      'Pacific Greens is designed around the water cycle. Instead of beginning with the building and adding irrigation, the study starts with the path water takes — from source, through dosing and the crop, to collection, treatment and back again.',
      'The building then wraps around that loop: diffuse glass for even light, ventilation sized for warm summers, and a floor plan arranged in a single direction of travel.',
      'Pacific Greens is fictional and illustrative. It presents an approach, not a measured outcome.',
    ],
    highlights: [
      { label: 'Recirculating loop', body: 'Nutrient solution captured, treated and reused.' },
      { label: 'Monitored water', body: 'Sensors at intake, dosing, return and discharge.' },
      { label: 'One-way flow', body: 'Seeding to harvest in a single direction.' },
      { label: 'Hygienic detailing', body: 'Cleanable surfaces and controlled zones.' },
    ],
  },
]

export const getProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug)
