import { useCallback, useEffect, useRef, useState } from "react"
import { greetings } from "../../data/site"

const SLOT = 620 // ms each greeting holds the stage
const LINE = 320 // centre line draws
const SPLIT = 900 // halves part
const FAST_SPLIT = 550
export const INTRO_KEY = "tanvi:intro-seen"

/**
 * Full-screen opening: four greetings, then the screen splits down the exact
 * centre and the halves slide apart to reveal the homepage underneath.
 *
 * Whether it plays is decided before first paint by the inline script in
 * index.html (sets <html data-intro="play" | "skip">), so neither returning
 * visitors nor first-timers see a flash of the wrong thing. When it finishes
 * it sets data-intro="done", which releases the hero's entrance transitions.
 */
export default function IntroSplash() {
  const [active, setActive] = useState(() => document.documentElement.dataset.intro === "play")
  const [index, setIndex] = useState(-1)
  const [phase, setPhase] = useState("greet") // greet → line → split
  const [fast, setFast] = useState(false)
  const timers = useRef([])
  const skipRef = useRef(null)

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  const at = (ms, fn) => timers.current.push(setTimeout(fn, ms))

  const finish = useCallback(() => {
    clearTimers()
    try {
      localStorage.setItem(INTRO_KEY, String(Date.now()))
    } catch {
      /* private mode: fine, it just plays again next time */
    }
    document.documentElement.dataset.intro = "done"
    setActive(false)
  }, [])

  const split = useCallback(
    (quick) => {
      clearTimers()
      setFast(quick)
      setPhase("split")
      at(quick ? FAST_SPLIT : SPLIT, finish)
    },
    [finish],
  )

  const skip = useCallback(() => {
    if (phase === "split") return
    setIndex(greetings.length - 1)
    split(true)
  }, [phase, split])

  // Timeline. Waits (briefly) for the greeting faces so no word flashes in a fallback font.
  useEffect(() => {
    if (!active) return
    let cancelled = false
    skipRef.current?.focus({ preventScroll: true })

    const fontsReady = Promise.all([
      document.fonts.load("italic 500 1em 'Fraunces Variable'"),
      document.fonts.load("500 1em 'Greet Devanagari'", "नमस्ते"),
      document.fonts.load("500 1em 'Greet Tamil'", "வணக்கம்"),
      document.fonts.load("500 1em 'Greet Malayalam'", "നമസ്കാരം"),
    ]).catch(() => {})
    const timeout = new Promise((r) => setTimeout(r, 900))

    Promise.race([fontsReady, timeout]).then(() => {
      if (cancelled) return
      greetings.forEach((_, i) => at(120 + i * SLOT, () => setIndex(i)))
      const lineAt = 120 + greetings.length * SLOT
      at(lineAt, () => setPhase("line"))
      at(lineAt + LINE, () => split(false))
    })

    return () => {
      cancelled = true
      clearTimers()
    }
  }, [active, split])

  // Esc skips.
  useEffect(() => {
    if (!active) return
    const onKey = (e) => e.key === "Escape" && skip()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [active, skip])

  if (!active) return null

  const stage = (
    <div className="intro-stage">
      {greetings.map((g, i) => (
        <div
          key={g.lang}
          className={`greet ${i === index ? "is-in" : ""} ${i < index ? "is-out" : ""}`}
        >
          <span
            lang={g.lang}
            className={`${g.font} text-butter leading-[1.25] font-medium ${
              // Malayalam's word is the widest; give it a little less room so it never clips on phones
              g.lang === "ml" ? "text-[clamp(2.5rem,10.5vw,8.5rem)]" : "text-[clamp(3rem,12vw,9.5rem)]"
            }`}
          >
            {g.text}
          </span>
          <span className="font-sans text-sm font-medium tracking-[0.3em] text-sky lowercase">{g.label}</span>
        </div>
      ))}
    </div>
  )

  return (
    <div className="intro fixed inset-0 z-100" data-phase={phase} data-fast={fast}>
      {/* Two halves, each showing the same stage clipped to its side. Decorative. */}
      <div aria-hidden="true">
        <div className="intro-half left">{stage}</div>
        <div className="intro-half right">{stage}</div>
        <span className="intro-line" />
      </div>
      <p className="sr-only">Hello, Namaste, Vanakkam, Namaskaram — welcome to Tanvi Lekshmi RM’s portfolio.</p>

      {/* progress dots */}
      <div aria-hidden="true" className="intro-chrome absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2.5">
        {greetings.map((g, i) => (
          <span
            key={g.lang}
            className={`size-2 rounded-full transition-colors duration-300 ${i <= index ? "bg-butter" : "bg-butter/25"}`}
          />
        ))}
      </div>

      <button
        ref={skipRef}
        type="button"
        onClick={skip}
        className="intro-chrome absolute top-5 right-5 cursor-pointer rounded-full border-2 border-butter/60 bg-transparent px-4 py-2 font-sans text-sm font-semibold text-butter transition-colors hover:border-butter hover:bg-butter hover:text-burgundy focus-visible:outline-butter md:top-auto md:right-8 md:bottom-7"
      >
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
