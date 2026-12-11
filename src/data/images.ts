// Image manifest. Every photograph is from Unsplash (Unsplash License) and depicts
// real, unrelated places — never a VITRAGROW project. See ASSETS.md.
export type ImageKey =
  | 'hero-structure-sunrise'
  | 'venlo-sunrise'
  | 'venlo-glow'
  | 'venlo-mono'
  | 'venlo-night'
  | 'roof-dusk'
  | 'roofline-overcast'
  | 'sawtooth-detail'
  | 'frame-field'
  | 'interior-growlights'
  | 'interior-golden'
  | 'tomato-highwire'
  | 'tomato-rows'
  | 'tunnel-lettuce'
  | 'hydro-rows'
  | 'hydro-gutters'
  | 'vertical-led'
  | 'lettuce-top'
  | 'aerial-rows'
  | 'aerial-fields'
  | 'greenhouses-dusk'
  | 'glass-bluesky'
  | 'roof-underside'
  | 'rows-golden'
  | 'glasshouse-sunset'

export interface ImageMeta { alt: string; width: number; height: number; author: string; source: string }

export const IMAGES: Record<ImageKey, ImageMeta> = {
  'hero-structure-sunrise': { alt: "Interior of an empty glass greenhouse at sunrise, its steel roof trusses converging toward a glowing end wall", width: 5922, height: 3948, author: "Alexander Ahlmann", source: "https://unsplash.com/photos/orange-building-Ro3E9aDU-Ac" },
  'venlo-sunrise': { alt: "Row of multi-span glass greenhouses silhouetted against a hazy sunrise, with a power pylon behind", width: 5472, height: 3648, author: "Elisa Photography", source: "https://unsplash.com/photos/greenhouses-and-a-power-line-tower-at-sunset-2zIvBGvZtEM" },
  'venlo-glow': { alt: "Multi-span glass greenhouse with sawtooth roofline, its interior glowing amber behind the glazing", width: 7360, height: 4912, author: "Lucas van Oort", source: "https://unsplash.com/photos/brown-tent-on-green-grass-field-during-daytime-TB5LEMHMsx8" },
  'venlo-mono': { alt: "Black-and-white study of a glass greenhouse facade, sawtooth roof peaks and mullions in shadow", width: 6500, height: 4333, author: "Fer Troulik", source: "https://unsplash.com/photos/a-black-and-white-photo-of-a-train-station-zVEI1_ReoG0" },
  'venlo-night': { alt: "Glass greenhouses illuminated warmly from within at night", width: 4272, height: 2856, author: "Jay Eshie", source: "https://unsplash.com/photos/greenhouses-illuminated-at-night-with-warm-interior-lights-iKT-sN_6U-o" },
  'roof-dusk': { alt: "Close view of a greenhouse glass roof at dusk, ridges catching warm interior light", width: 5152, height: 7728, author: "Dmitry Spravko", source: "https://unsplash.com/photos/greenhouse-with-lights-on-at-dusk-qRmo0rjr4KI" },
  'roofline-overcast': { alt: "Sawtooth greenhouse rooflines with open roof vents under an overcast sky", width: 5472, height: 3648, author: "Elliot Parker", source: "https://unsplash.com/photos/a-group-of-glass-buildings-sitting-next-to-each-other-QpPJcUAcl68" },
  'sawtooth-detail': { alt: "Detail of a folded glass facade with repeating sharp geometric peaks", width: 6000, height: 4000, author: "J. Young Jeong", source: "https://unsplash.com/photos/modern-glass-building-with-geometric-facade-patterns-xDxROy3l-8Q" },
  'frame-field': { alt: "Bare steel greenhouse frame standing in a green field during construction", width: 3000, height: 2000, author: "david Griffiths", source: "https://unsplash.com/photos/a-large-greenhouse-with-many-windows-kw4rv8og5W8" },
  'interior-growlights': { alt: "Symmetrical view up into a commercial greenhouse roof with supplemental grow lights", width: 4375, height: 2917, author: "Fer Troulik", source: "https://unsplash.com/photos/the-inside-of-a-building-with-a-lot-of-windows-OWFvX9upepU" },
  'interior-golden': { alt: "Golden light streaming through a greenhouse structure with dark steel framing", width: 2270, height: 4032, author: "Jonas Denil", source: "https://unsplash.com/photos/black-wooden-frame-aa73SZ6eCtI" },
  'tomato-highwire': { alt: "Long rows of high-wire tomato crops in a commercial greenhouse with a heating-pipe rail between them", width: 3840, height: 5760, author: "Markus Spiske", source: "https://unsplash.com/photos/a-long-row-of-tomatoes-growing-in-a-greenhouse-9cHVqn9bBpQ" },
  'tomato-rows': { alt: "Perspective down a commercial tomato greenhouse aisle with ripening trusses on both sides", width: 4000, height: 6000, author: "George Dagerotip", source: "https://unsplash.com/photos/a-long-row-of-plants-growing-in-a-greenhouse-IEP2WvQYoI8" },
  'tunnel-lettuce': { alt: "Wide-span greenhouse interior with a continuous field of leafy green crops", width: 4080, height: 2720, author: "wei", source: "https://unsplash.com/photos/a-large-greenhouse-filled-with-lots-of-green-plants-eoj6t-cMtNs" },
  'hydro-rows': { alt: "Raised hydroponic beds of leafy greens running the length of a covered greenhouse", width: 9504, height: 6336, author: "Ames May", source: "https://unsplash.com/photos/a-greenhouse-filled-with-lots-of-green-plants-lq6RPxANYaQ" },
  'hydro-gutters': { alt: "Rows of young plants in raised growing gutters inside a nursery greenhouse", width: 7952, height: 5304, author: "Phil Hearing", source: "https://unsplash.com/photos/rows-of-green-plants-in-a-nursery-greenhouse-nOHcGgkDJbo" },
  'vertical-led': { alt: "Indoor growing racks lit by pink-violet LED fixtures, converging in perspective", width: 5458, height: 3639, author: "Petr", source: "https://unsplash.com/photos/a-large-room-filled-with-lots-of-plants--tbMPiOvwFA" },
  'lettuce-top': { alt: "Aerial view of dense rows of leafy crops separated by a narrow path", width: 3072, height: 4096, author: "Bernd Dittrich", source: "https://unsplash.com/photos/cabbage-plants-in-field-rows-ZejAny9EH_k" },
  'aerial-rows': { alt: "Aerial view of parallel rows of covered crop structures forming a rhythmic pattern", width: 2889, height: 4096, author: "Bernd Dittrich", source: "https://unsplash.com/photos/aerial-view-of-parallel-rows-of-covered-crops-or-greenhouses-uGIJGqgDYi8" },
  'aerial-fields': { alt: "Aerial view of parallel agricultural rows covered with protective netting", width: 4096, height: 2561, author: "Bernd Dittrich", source: "https://unsplash.com/photos/aerial-view-of-parallel-agricultural-rows-covered-with-protective-netting-BqCkvmkewd0" },
  'greenhouses-dusk': { alt: "Cluster of glass greenhouses under a dramatic blue dusk sky", width: 6000, height: 4000, author: "Abigail Lynn", source: "https://unsplash.com/photos/yellow-houses-under-cloudy-sky-7N45aBlDn-k" },
  'glass-bluesky': { alt: "Glass greenhouse panels and framing against a clear blue sky with low sun", width: 5152, height: 3864, author: "Wisely Woven", source: "https://unsplash.com/photos/the-sun-is-shining-through-the-windows-of-a-greenhouse-FddLYKviXO4" },
  'roof-underside': { alt: "Looking up at a greenhouse roof: curved steel members and glazing bars against the sky", width: 5909, height: 3951, author: "Martin Tampubolon", source: "https://unsplash.com/photos/a-close-up-of-a-metal-structure-vfoEyqKDTWw" },
  'rows-golden': { alt: "Row of glass greenhouses during golden hour with the sun behind", width: 4160, height: 6240, author: "Daniel Begel", source: "https://unsplash.com/photos/glass-greenhouses-in-berkeley-sC_NIo8uH00" },
  'glasshouse-sunset': { alt: "Glass greenhouse in a field lit by late afternoon sun", width: 6000, height: 4000, author: "Abigail Lynn", source: "https://unsplash.com/photos/green-house-under-white-clouds-during-daytime-sNNzq24-cvw" },
}

export const IMAGE_WIDTHS = [800, 1600, 2400] as const
