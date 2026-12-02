// A brown laying hen, drawn in profile and facing right.
// Layered plumage (tail fan, scalloped body feathers, wing coverts, neck
// hackles), a serrated comb, wattles, an amber eye and two-jointed legs so
// the run reads like a real bird. `mode` selects the CSS animation set:
// running | strain | jump | look | idle
const BODY =
  'M152 78 C130 88 104 94 82 84 C62 76 48 98 50 120 C52 150 80 172 116 172 C152 172 178 148 178 120 C178 104 168 88 152 78Z'
const NECK =
  'M136 92 C140 66 154 44 172 38 C188 36 196 50 192 64 C188 84 184 102 178 122 C160 118 144 108 136 92Z'
const WING = 'M86 106 C98 92 132 90 152 106 C150 128 124 148 96 144 C80 140 76 122 86 106Z'
const TAIL_FEATHER = 'M0 0 C-11 -22 -9 -56 0 -76 C9 -56 11 -22 0 0Z'
const TAIL = [
  { angle: -66, scale: 0.78 },
  { angle: -50, scale: 0.92 },
  { angle: -34, scale: 1 },
  { angle: -19, scale: 0.94 },
  { angle: -5, scale: 0.8 },
]

function Leg({ x, side }) {
  return (
    <g className={`leg leg--${side}`}>
      <ellipse className="leg__thigh" cx={x} cy="163" rx="9" ry="15" />
      <g className={`shank shank--${side}`}>
        <path className="leg__bone" d={`M${x} 174 L${x + 1} 204`} />
        <path
          className="leg__toes"
          d={`M${x + 1} 204 L${x + 20} 209 M${x + 1} 204 L${x + 16} 214 M${x + 1} 204 L${x + 7} 215 M${x + 1} 204 L${x - 8} 210`}
        />
        <circle className="leg__hock" cx={x} cy="175" r="3.4" />
      </g>
    </g>
  )
}

export default function Chicken({ mode = 'idle', className = '' }) {
  return (
    <svg
      className={`chicken chicken--${mode} ${className}`}
      viewBox="0 0 240 220"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="henBody" cx="55%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#dc8f4e" />
          <stop offset="45%" stopColor="#b5602a" />
          <stop offset="100%" stopColor="#7a3312" />
        </radialGradient>
        <linearGradient id="henShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="45%" stopColor="#2a0c00" stopOpacity="0" />
          <stop offset="100%" stopColor="#2a0c00" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="henNeck" x1="0.3" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#e8a85e" />
          <stop offset="50%" stopColor="#c87534" />
          <stop offset="100%" stopColor="#9a4a1c" />
        </linearGradient>
        <radialGradient id="henHead" cx="45%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ecb06a" />
          <stop offset="100%" stopColor="#bd6a2e" />
        </radialGradient>
        <linearGradient id="henWing" x1="0.8" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#bf6b30" />
          <stop offset="60%" stopColor="#8e4219" />
          <stop offset="100%" stopColor="#5f270e" />
        </linearGradient>
        <linearGradient id="henTail" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#7a3312" />
          <stop offset="55%" stopColor="#4a1f0c" />
          <stop offset="100%" stopColor="#1e0d07" />
        </linearGradient>
        <linearGradient id="henComb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4544a" />
          <stop offset="100%" stopColor="#a8141c" />
        </linearGradient>
        <linearGradient id="henBeak" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5c661" />
          <stop offset="100%" stopColor="#c98a25" />
        </linearGradient>
        <pattern id="henFeathers" width="13" height="9" patternUnits="userSpaceOnUse">
          <path
            d="M0 2 Q3.25 9 6.5 2 Q9.75 9 13 2"
            fill="none"
            stroke="#55200a"
            strokeWidth="1"
            opacity="0.38"
          />
          <path
            d="M0 1.2 Q3.25 8.2 6.5 1.2 Q9.75 8.2 13 1.2"
            fill="none"
            stroke="#f1b877"
            strokeWidth="0.6"
            opacity="0.3"
          />
        </pattern>
        <clipPath id="henBodyClip">
          <path d={BODY} />
        </clipPath>
        <clipPath id="henNeckClip">
          <path d={NECK} />
        </clipPath>
      </defs>

      <Leg x={104} side="b" />
      <Leg x={119} side="a" />

      <g className="chicken__torso">
        {/* tail fan */}
        <g className="chicken__tail">
          {TAIL.map((f) => (
            <g key={f.angle} transform={`translate(70 100) rotate(${f.angle}) scale(${f.scale})`}>
              <path d={TAIL_FEATHER} fill="url(#henTail)" />
              <path d="M0 -4 L0 -70" stroke="#a4602f" strokeWidth="1" opacity="0.5" />
            </g>
          ))}
        </g>

        {/* body */}
        <path d={BODY} fill="url(#henBody)" />
        <g clipPath="url(#henBodyClip)">
          <ellipse cx="60" cy="126" rx="17" ry="22" fill="#d39457" opacity="0.7" />
          <ellipse cx="110" cy="154" rx="48" ry="20" fill="#e4a96c" opacity="0.5" />
          <rect x="40" y="70" width="150" height="110" fill="url(#henFeathers)" />
          <path d={BODY} fill="url(#henShade)" />
        </g>
        <path
          d="M150 80 C128 90 104 96 82 86"
          fill="none"
          stroke="#f6c489"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* wing */}
        <g className="chicken__wing">
          <path d="M98 144 C82 152 66 150 54 140 C70 139 84 134 92 126Z" fill="#4f200b" />
          <path d="M104 146 C92 156 78 158 66 152 C80 148 92 142 98 134Z" fill="#632a0f" />
          <path d={WING} fill="url(#henWing)" />
          <g fill="none" strokeLinecap="round">
            <path
              d="M96 112 Q104 122 112 112 Q120 122 128 112 Q136 122 144 112 M90 124 Q98 134 106 124 Q114 134 122 124 Q130 134 138 124 M96 136 Q104 144 112 136 Q120 144 126 136"
              stroke="#4a1c08"
              strokeWidth="1.4"
              opacity="0.55"
            />
            <path d="M88 106 C100 94 130 92 150 106" stroke="#eeb074" strokeWidth="2" opacity="0.6" />
          </g>
        </g>

        {/* neck + head */}
        <g className="chicken__neck">
          <path d={NECK} fill="url(#henNeck)" />
          <g clipPath="url(#henNeckClip)" fill="none" strokeLinecap="round">
            <path
              d="M160 56 C152 70 146 82 140 94 M168 60 C160 78 153 90 147 102 M176 64 C170 84 163 98 157 110 M184 68 C180 88 174 102 168 116"
              stroke="#f7cf95"
              strokeWidth="1.6"
              opacity="0.6"
            />
            <path
              d="M164 58 C156 74 150 86 144 98 M172 62 C165 81 158 94 152 106 M180 66 C175 86 169 100 163 113"
              stroke="#7a3312"
              strokeWidth="1.2"
              opacity="0.4"
            />
          </g>

          <g className="chicken__head">
            <path
              d="M163 44 C160 34 163 25 168 31 C169 21 176 17 179 27 C183 19 190 21 189 31 C194 28 197 35 192 42 C184 37 172 38 163 44Z"
              fill="url(#henComb)"
            />
            <path d="M185 69 C191 72 190 86 184 87 C179 84 180 74 185 69Z" fill="#8f1118" />
            <circle cx="177" cy="54" r="16" fill="url(#henHead)" />
            <ellipse cx="183" cy="57" rx="9" ry="8" fill="#d8363a" />
            <ellipse cx="172" cy="64" rx="3.5" ry="5" fill="#c22a30" />
            <path d="M188 67 C197 68 198 85 190 89 C183 86 182 74 188 67Z" fill="url(#henComb)" />
            <path d="M191 50 C198 51 206 56 210 61 L191 62Z" fill="url(#henBeak)" />
            <path d="M191 62 L204 63 C199 66 195 67 191 66Z" fill="#a9701c" />
            <circle cx="195" cy="56" r="0.9" fill="#6b4310" />
            <g className="chicken__eye">
              <circle cx="182" cy="53" r="4.8" fill="#1b0d05" />
              <circle cx="182" cy="53" r="4" fill="#e98a1a" />
              <circle cx="182.4" cy="53" r="2.2" fill="#120803" />
              <circle cx="183.4" cy="51.8" r="0.9" fill="#fff" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}
