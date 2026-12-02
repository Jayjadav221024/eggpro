// A clean white table egg: narrow crown, full base, smooth porcelain shading,
// a faint shell grain, soft speculars and — once the sun is up — a golden
// backlit rim and a slow glint across the shell.
const SHELL = 'M50 3C70 3 93 50 93 84C93 110 74 127 50 127C26 127 7 110 7 84C7 50 30 3 50 3Z'

export default function Egg() {
  return (
    <svg className="egg" viewBox="0 0 100 130" aria-hidden="true">
      <defs>
        <radialGradient id="eggBase" cx="38%" cy="30%" r="86%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="34%" stopColor="#fdfaf2" />
          <stop offset="64%" stopColor="#f1e8d6" />
          <stop offset="88%" stopColor="#d6c7ab" />
          <stop offset="100%" stopColor="#b7a685" />
        </radialGradient>
        {/* cool shadow on the side facing away from the light */}
        <radialGradient id="eggShade" cx="28%" cy="20%" r="102%">
          <stop offset="0%" stopColor="#0b2748" stopOpacity="0" />
          <stop offset="62%" stopColor="#0b2748" stopOpacity="0" />
          <stop offset="100%" stopColor="#0b2748" stopOpacity="0.34" />
        </radialGradient>
        <linearGradient id="eggBounce" x1="0" y1="0" x2="0" y2="1">
          <stop offset="76%" stopColor="#f5a828" stopOpacity="0" />
          <stop offset="100%" stopColor="#f5a828" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="eggSweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>

        {/* very fine shell grain — just enough to stop it looking like plastic */}
        <filter id="eggPores" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  3 0 0 0 -1.5"
          />
        </filter>
        <filter id="eggBlurL" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="eggBlurM" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id="eggBlurS" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <clipPath id="eggClip">
          <path d={SHELL} />
        </clipPath>
      </defs>

      <g clipPath="url(#eggClip)">
        <path d={SHELL} fill="url(#eggBase)" />
        <rect width="100" height="130" filter="url(#eggPores)" opacity="0.14" />
        <path d={SHELL} fill="url(#eggShade)" />
        <path d={SHELL} fill="url(#eggBounce)" />

        {/* backlit rim from the rising sun */}
        <path
          className="egg__rim"
          d={SHELL}
          fill="none"
          stroke="#ffd98a"
          strokeWidth="6"
          filter="url(#eggBlurM)"
        />

        {/* speculars */}
        <ellipse
          cx="34"
          cy="42"
          rx="10"
          ry="22"
          transform="rotate(-22 34 42)"
          fill="#fff"
          opacity="0.75"
          filter="url(#eggBlurL)"
        />
        <ellipse
          cx="33"
          cy="31"
          rx="3.2"
          ry="7"
          transform="rotate(-22 33 31)"
          fill="#fff"
          opacity="0.95"
          filter="url(#eggBlurS)"
        />
        <rect className="egg__sweep" x="-40" y="-10" width="34" height="150" fill="url(#eggSweep)" />
      </g>
      <path d={SHELL} fill="none" stroke="#a8977a" strokeWidth="0.8" opacity="0.5" />
    </svg>
  )
}
