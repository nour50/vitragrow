/**
 * Original architectural section drawing of a multi-span Venlo greenhouse,
 * 1200 × 640 units. Each technical system is grouped with data-sys so the
 * explorer can highlight it. Purely presentational (aria-hidden).
 */
const PEAKS = Array.from({ length: 8 }, (_, k) => 320 + 112 * k)
const COLUMNS = [264, 488, 712, 936, 1160]
const ROWS = Array.from({ length: 10 }, (_, k) => 300 + 80 * k)
const AISLES = ROWS.slice(0, -1).map((x) => x + 40)
const VENTS = [432, 656, 880, 1104]

const roofPath = `M264 250 ${PEAKS.map((p) => `L${p} 200 L${p + 56} 250`).join(' ')}`
const trussDiag = Array.from({ length: 24 }, (_, i) => {
  const x = 264 + i * 37.33
  return `M${x.toFixed(1)} 290 L${(x + 18.67).toFixed(1)} 250 L${(x + 37.33).toFixed(1)} 290`
}).join(' ')

export function GreenhouseSection({ active, label }: { active: string | null; label?: { x: number; y: number; text: string } }) {
  return (
    <svg className="gh-section" viewBox="0 0 1200 640" data-active={active ?? undefined} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gh-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9EF70" stopOpacity="0.28" />
          <stop offset="1" stopColor="#B9EF70" stopOpacity="0" />
        </linearGradient>
        <pattern id="gh-ground" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V10" stroke="currentColor" strokeWidth="1" opacity="0.18" />
        </pattern>
      </defs>

      {/* Sun angle (context) */}
      <g className="gh-context">
        <path d="M60 60 L220 196 M100 40 L260 176 M140 20 L300 156" strokeDasharray="2 6" />
        <circle cx="48" cy="48" r="14" />
      </g>

      {/* Ground */}
      <g className="gh-context">
        <rect x="0" y="560" width="1200" height="28" fill="url(#gh-ground)" stroke="none" />
        <path d="M0 560H1200" />
      </g>

      {/* Structure */}
      <g data-sys="structure">
        <path className="gh-heavy" d={roofPath} />
        <path className="gh-heavy" d={COLUMNS.map((x) => `M${x} 250V560`).join(' ')} />
        <path d="M264 250H1160 M264 290H1160" />
        <path className="gh-thin" d={trussDiag} />
        <path d={COLUMNS.map((x) => `M${x - 12} 560h24v10h-24z`).join(' ')} />
        <path className="gh-thin" d={PEAKS.map((p) => `M${p} 200V250`).join(' ')} />
      </g>

      {/* Ventilation: open ridge vents + air movement */}
      <g data-sys="ventilation">
        <path className="gh-heavy" d={VENTS.map((p) => `M${p} 200 L${p + 44} 180`).join(' ')} />
        <path className="gh-flow" d={VENTS.map((p) => `M${p - 14} 236 C ${p - 4} 214, ${p + 18} 196, ${p + 30} 150`).join(' ')} />
        <path className="gh-thin" d={VENTS.map((p) => `M${p + 30} 150 l-8 4 M${p + 30} 150 l1 9`).join(' ')} />
      </g>

      {/* Energy: buffer tank, heating pipe rails, energy screen */}
      <g data-sys="energy">
        <path d="M40 560V400 a35 18 0 0 1 70 0V560" />
        <path className="gh-thin" d="M40 440H110 M40 480H110 M40 520H110" />
        <path d="M110 548H1160 M110 540H150" />
        {AISLES.map((x) => (
          <g key={x}>
            <circle cx={x - 8} cy="550" r="4" />
            <circle cx={x + 8} cy="550" r="4" />
          </g>
        ))}
        <path className="gh-dash" d="M264 306H1160" />
        <path d="M268 298v16 M276 298v16" />
      </g>

      {/* Irrigation & fertigation: unit, supply line, drippers on gutters */}
      <g data-sys="irrigation">
        <path d="M150 560V470H235V560" />
        <circle cx="173" cy="500" r="12" />
        <circle cx="210" cy="500" r="12" />
        <path className="gh-thin" d="M160 530H225 M160 540H225" />
        <path className="gh-dash" d="M235 526H1090" />
        {ROWS.map((x) => (
          <path key={x} className="gh-thin" d={`M${x} 526V514`} />
        ))}
      </g>

      {/* Crop rows: gutters, stems, leaves, high wire */}
      <g className="gh-crop">
        <path className="gh-thin" d="M264 344H1090" />
        {ROWS.map((x) => (
          <g key={x}>
            <rect x={x - 15} y="512" width="30" height="10" />
            <path d={`M${x} 512V352 l-4 -8`} />
            <path
              className="gh-thin"
              d={[380, 410, 440, 470, 495].map((y, i) => `M${x} ${y} l${i % 2 ? 16 : -16} -10`).join(' ')}
            />
          </g>
        ))}
      </g>

      {/* Supplemental lighting */}
      <g data-sys="lighting">
        {ROWS.map((x) => (
          <g key={x}>
            <path className="gh-thin" d={`M${x} 290V312`} />
            <path d={`M${x - 13} 312h26l-4 7h-18z`} />
            <path className="gh-beam" d={`M${x - 9} 319 L${x - 34} 500 L${x + 34} 500 L${x + 9} 319Z`} />
          </g>
        ))}
      </g>

      {/* Environmental sensors: measuring box + weather station */}
      <g data-sys="sensors">
        <path className="gh-thin" d="M820 290V398" />
        <rect x="806" y="398" width="28" height="28" />
        <path className="gh-thin" d="M812 406h16 M812 412h16 M812 418h10" />
        <path d="M1104 200V140 M1090 140h28 M1090 140l-6 -8 M1118 140l6 -8" />
        <circle cx="1104" cy="128" r="5" />
      </g>

      {/* Climate: air handling unit + perforated air duct */}
      <g data-sys="climate">
        <rect x="1100" y="468" width="52" height="92" />
        <circle cx="1126" cy="498" r="16" />
        <path className="gh-thin" d="M1126 482V514 M1110 498H1142 M1115 487L1137 509 M1137 487L1115 509" />
        <path className="gh-thin" d="M1108 534h36 M1108 542h36" />
        <path className="gh-dash" d="M264 456H1100" />
        <path className="gh-thin" d={AISLES.map((x) => `M${x} 456v-6`).join(' ')} />
      </g>

      {/* Dimensions & annotation */}
      <g className="gh-dim">
        <path d="M264 120H488 M264 112v16 M488 112v16" />
        <path d="M1184 250V560 M1176 250h16 M1176 560h16" />
        <text x="376" y="108" textAnchor="middle">
          BAY · 9.60 M
        </text>
        <text x="1196" y="410" textAnchor="middle" transform="rotate(-90 1196 410)">
          GUTTER H · 7.00 M
        </text>
        <text x="1160" y="612" textAnchor="end">
          SECTION A—A′ · VITRA 01 · NOT TO SCALE · ILLUSTRATIVE
        </text>
        <text x="40" y="612">
          VG-TS-01
        </text>
      </g>

      {/* Leader line to the active hotspot */}
      {label && (
        <g className="gh-leader" key={label.text}>
          <path d={`M${label.x} ${label.y - 18} V 70 H ${label.x > 700 ? label.x - 160 : label.x + 160}`} pathLength={1} />
          <circle cx={label.x} cy="70" r="3" />
          <text x={label.x > 700 ? label.x - 166 : label.x + 166} y="74" textAnchor={label.x > 700 ? 'end' : 'start'}>
            {label.text}
          </text>
        </g>
      )}
    </svg>
  )
}
