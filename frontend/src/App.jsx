import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Chicken from './components/Chicken.jsx'
import Egg from './components/Egg.jsx'
import './App.css'

// ---- Edit these to change the wording -------------------------------------
const BRAND_NAME = 'EggPro'
const LOGO_SRC = '/logo.jpg' // file lives in frontend/public/

// The big line. Each part is animated letter by letter.
const HEADLINE = [
  { text: 'We are', tone: 'shell' },
  { text: 'coming soon', tone: 'yolk' },
]

// "Hatch" here always means the launch — the egg itself is for the table.
const QUOTES = [
  'Will it hatch? Won’t it hatch? Our launch will — very soon.',
  'Not cracked. Not broken. Just perfectly fresh.',
  'Good things take time. Great eggs are worth the wait.',
  'Don’t count your chickens… but do count on us.',
  'The shell is holding. The wait is almost over.',
  'Something egg-straordinary is on its way.',
]

const POKES = [
  'Not yet!',
  'Still fresh. Still whole.',
  'Patience, friend.',
  'Unbreakable. Told you.',
  'Nice try. Soon!',
]

// "Will our launch hatch?" — what the page and the egg answer to each vote
const VOTES = {
  yes: {
    label: 'It will hatch',
    reply: 'Correct. Our launch is hatching very soon.',
    egg: 'Believer!',
  },
  no: {
    label: 'It won’t hatch',
    reply: 'Bold. We have noted your doubt… and we are launching anyway.',
    egg: 'Watch us.',
  },
}

const SEAL_TEXT = 'COMING SOON  •  FRESHLY LAID  •  NEVER CRACKED  •  EGGPRO  •  '
// ---------------------------------------------------------------------------

// Story beats: [phase, start time in ms]
const TIMELINE = [
  ['run', 0],
  ['lay', 2600],
  ['drop', 3800],
  ['look', 4850],
  ['leave', 7600],
  ['reveal', 9100],
]

const CHICKEN_MODE = {
  run: 'running',
  lay: 'strain',
  drop: 'jump',
  look: 'look',
  leave: 'running',
}

function seeded(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const [runId, setRunId] = useState(0)
  const [phase, setPhase] = useState(() => (prefersReducedMotion() ? 'reveal' : 'run'))
  const [quote, setQuote] = useState(0)
  const [poke, setPoke] = useState(0)
  const [poking, setPoking] = useState(false)
  const [eggSays, setEggSays] = useState('')
  const [bubbleSide, setBubbleSide] = useState('right')
  const [taps, setTaps] = useState(0)
  const [vote, setVote] = useState(null)
  const pokeTimer = useRef(null)

  // Play the story.
  useEffect(() => {
    if (prefersReducedMotion()) {
      setPhase('reveal')
      return undefined
    }
    setPhase('run')
    const timers = TIMELINE.slice(1).map(([name, at]) => setTimeout(() => setPhase(name), at))
    return () => timers.forEach(clearTimeout)
  }, [runId])

  // Rotate the hatch quotes once the name is on screen.
  useEffect(() => {
    if (phase !== 'reveal') return undefined
    const id = setInterval(() => setQuote((q) => (q + 1) % QUOTES.length), 4200)
    return () => clearInterval(id)
  }, [phase])

  useEffect(() => () => clearTimeout(pokeTimer.current), [])

  const replay = useCallback(() => {
    setPoke(0)
    setPoking(false)
    setQuote(0)
    setTaps(0)
    setVote(null)
    setRunId((n) => n + 1)
  }, [])

  // Make the egg wobble and say something.
  // `side` is where the click came from, so the bubble appears on that side of the egg.
  const nudge = useCallback((text, side) => {
    setEggSays(text)
    setBubbleSide(side)
    setPoke((n) => n + 1)
    setPoking(true)
    clearTimeout(pokeTimer.current)
    pokeTimer.current = setTimeout(() => setPoking(false), 1700)
  }, [])

  const pokeEgg = (e) => {
    if (phase !== 'reveal') return
    // keyboard presses have no pointer position (detail === 0): default to the right
    const box = e.currentTarget.getBoundingClientRect()
    const side = e.detail > 0 && e.clientX < box.left + box.width / 2 ? 'left' : 'right'
    nudge(POKES[taps % POKES.length], side)
    setTaps((n) => n + 1)
  }

  // "It will hatch" is the left button, "It won't hatch" the right one
  const castVote = (choice) => {
    setVote(choice)
    nudge(VOTES[choice].egg, choice === 'yes' ? 'left' : 'right')
  }

  const stars = useMemo(() => {
    const r = seeded(7)
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: `${(r() * 100).toFixed(2)}%`,
      top: `${(r() * 68).toFixed(2)}%`,
      size: `${(1 + r() * 2.2).toFixed(2)}px`,
      delay: `${(r() * 4).toFixed(2)}s`,
      dur: `${(2 + r() * 3).toFixed(2)}s`,
    }))
  }, [])

  const motes = useMemo(() => {
    const r = seeded(21)
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${(4 + r() * 92).toFixed(2)}%`,
      size: `${(3 + r() * 5).toFixed(1)}px`,
      delay: `${(r() * 9).toFixed(2)}s`,
      dur: `${(7 + r() * 8).toFixed(2)}s`,
      drift: `${(-40 + r() * 80).toFixed(0)}px`,
    }))
  }, [])

  const feathers = useMemo(() => {
    const r = seeded(99)
    return Array.from({ length: 9 }, (_, i) => ({
      id: i,
      dx: `${(-150 + r() * 300).toFixed(0)}px`,
      dy: `${(-60 - r() * 150).toFixed(0)}px`,
      rot: `${(-360 + r() * 720).toFixed(0)}deg`,
      delay: `${(r() * 0.15).toFixed(2)}s`,
    }))
  }, [])

  const eggState =
    phase === 'run' || phase === 'lay' ? 'hidden' : phase === 'drop' || phase === 'look' ? 'fall' : 'rest'
  const chickenMode = CHICKEN_MODE[phase]
  const brandName = BRAND_NAME
  const headline = HEADLINE.map((b) => b.text).join(' ')
  let letterIndex = 0

  return (
    <main className="stage" data-phase={phase} key={runId}>
      {/* ---------- sky ---------- */}
      <div className="sky sky--night" />
      <div className="sky sky--dawn" />
      <div className="stars">
        {stars.map((s) => (
          <i
            key={s.id}
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              animationDuration: s.dur,
            }}
          />
        ))}
      </div>

      <div className="rays">
        <div className="rays__spin" />
      </div>
      <div className="sun" />

      <svg className="hills" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="hill hill--far"
          d="M0 200 V120 C180 40 320 60 480 110 C640 160 760 50 940 70 C1120 90 1260 150 1440 90 V200Z"
        />
        <path
          className="hill hill--near"
          d="M0 200 V160 C200 100 380 150 560 150 C760 150 860 100 1060 130 C1240 156 1340 130 1440 150 V200Z"
        />
      </svg>

      {phase === 'reveal' && (
        <>
          <div className="motes">
            {motes.map((m) => (
              <i
                key={m.id}
                style={{
                  left: m.left,
                  width: m.size,
                  height: m.size,
                  animationDelay: m.delay,
                  animationDuration: m.dur,
                  '--drift': m.drift,
                }}
              />
            ))}
          </div>
          <div className="bg-chicken">
            <Chicken mode="running" />
          </div>
        </>
      )}

      {/* ring of lettering that turns behind the egg; the ground hides its lower arc */}
      <div className="seal" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <path id="sealPath" d="M100 100 m-86 0 a86 86 0 1 1 172 0 a86 86 0 1 1 -172 0" />
          </defs>
          <circle cx="100" cy="100" r="97" />
          <circle className="seal__dash" cx="100" cy="100" r="78" />
          <text>
            <textPath href="#sealPath" textLength="538" lengthAdjust="spacing" xmlSpace="preserve">
              {SEAL_TEXT}
            </textPath>
          </text>
        </svg>
      </div>

      <div className="ground" />

      {/* ---------- the egg ---------- */}
      <div className={`egg-shadow egg-shadow--${eggState}`} />
      {eggState === 'fall' && (
        <>
          <span className="ring ring--1" />
          <span className="ring ring--2" />
          <span className="ring ring--3" />
          <span className="boing">BOING!</span>
          <div className="feathers">
            {feathers.map((f) => (
              <i
                key={f.id}
                style={{ '--dx': f.dx, '--dy': f.dy, '--rot': f.rot, animationDelay: f.delay }}
              />
            ))}
          </div>
        </>
      )}

      <div className={`egg-wrap egg-wrap--${eggState}`}>
        {poke > 0 && poking && (
          <span className={`bubble bubble--egg bubble--${bubbleSide}`} key={poke}>
            {eggSays}
          </span>
        )}
        <div className="egg-y">
          {/* two identical animations, alternated so every tap restarts the wobble */}
          <div className={`egg-rock ${poking ? (poke % 2 ? 'is-poked-a' : 'is-poked-b') : ''}`}>
            <button
              type="button"
              className="egg-btn"
              onClick={pokeEgg}
              tabIndex={phase === 'reveal' ? 0 : -1}
              aria-label="Tap the egg to see if it hatches"
            >
              <Egg />
            </button>
          </div>
        </div>
      </div>

      {/* ---------- the hen ---------- */}
      {chickenMode && (
        <div className="chicken-x">
          {phase === 'lay' && <span className="bubble bubble--hen">Bawk… BAWK!!</span>}
          {phase === 'look' && <span className="bubble bubble--hen bubble--late">It didn’t crack?!</span>}
          <span className="hen-shadow" />
          <div className="chicken-y">
            <div className="chicken-tilt">
              <div className="chicken-flip">
                <Chicken mode={chickenMode} />
              </div>
            </div>
          </div>
          <div className="dust">
            <i />
            <i />
            <i />
          </div>
        </div>
      )}

      {/* ---------- the message ---------- */}
      <section className="hero">
        <img className="hero__logo" src={LOGO_SRC} alt={`${brandName} logo`} width="150" height="150" />
        <h1 className="hero__title" aria-label={headline}>
          {HEADLINE.map((part, p) => (
            <span key={part.text} aria-hidden="true">
              {p > 0 && ' '}
              <span className={`word word--${part.tone}`}>
                {[...part.text].map((ch) => {
                  const i = letterIndex++
                  return (
                    <span className="letter" style={{ '--i': i }} key={i}>
                      {ch === ' ' ? ' ' : ch}
                    </span>
                  )
                })}
              </span>
            </span>
          ))}
        </h1>
        <p className="hero__tag">Fresh eggs · on the way</p>
        <div className="hero__quote" aria-live="polite">
          <p key={quote}>“{QUOTES[quote]}”</p>
        </div>
        <div className="vote">
          <span className="vote__ask" key={vote ?? 'ask'}>
            {vote ? VOTES[vote].reply : 'Will our launch hatch? Cast your vote.'}
          </span>
          <span className="vote__btns">
            {Object.entries(VOTES).map(([id, v]) => (
              <button
                type="button"
                key={id}
                className={`vote__btn vote__btn--${id} ${vote === id ? 'is-picked' : ''}`}
                onClick={() => castVote(id)}
                tabIndex={phase === 'reveal' ? 0 : -1}
                aria-pressed={vote === id}
              >
                {v.label}
              </button>
            ))}
          </span>
        </div>
      </section>

      {/* ---------- incubator read-outs ---------- */}
      <ul className="stats">
        <li>
          <b>Just laid</b>
          <span>Freshness</span>
        </li>
        <li>
          <b key={taps}>{taps}</b>
          <span>Taps survived</span>
        </li>
        <li>
          <b>0</b>
          <span>Cracks</span>
        </li>
      </ul>

      <div className="grain" />
      <div className="vignette" />

      <footer className="footer">
        <span>© {new Date().getFullYear()} {brandName}. All rights reserved.</span>
        <button type="button" className="replay" onClick={replay}>
          ↻ Replay
        </button>
      </footer>
    </main>
  )
}
