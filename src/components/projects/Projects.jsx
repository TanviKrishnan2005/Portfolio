import { useCallback, useEffect, useRef, useState } from "react"
import { useSearchParams } from "react-router"
import { projects } from "../../data/projects"
import SparkleSticker from "../ui/SparkleSticker"
import PixelEdge from "../ui/PixelEdge"
import ProjectPreview from "./ProjectPreview"
import ProjectDialog from "./ProjectDialog"

const pad = (n) => String(n).padStart(2, "0")

/**
 * Projects carousel. A native scroll-snap track (so touch and trackpad swipes
 * feel right), with the centred card highlighted and its neighbours peeking in.
 * Arrows, dots and ←/→ keys move one card; clicking a side card brings it to
 * the centre; clicking the centre card opens its details.
 *
 * The open project lives in the URL (?project=slug), so the homepage can link
 * straight to a project's details and every details view has its own link.
 */
export default function Projects() {
  const trackRef = useRef(null)
  const cardRefs = useRef([])
  const dialogRef = useRef(null)
  const [active, setActive] = useState(0)
  const [searchParams, setSearchParams] = useSearchParams()
  const slug = searchParams.get("project")
  const found = projects.findIndex((p) => p.slug === slug)
  const open = found === -1 ? null : found

  const setOpen = useCallback(
    (i) => setSearchParams(i === null ? {} : { project: projects[i].slug }, { replace: true }),
    [setSearchParams],
  )

  // Which card is nearest the centre of the track?
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const measure = () => {
      frame = 0
      const mid = track.scrollLeft + track.clientWidth / 2
      let best = 0
      let bestDist = Infinity
      cardRefs.current.forEach((card, i) => {
        if (!card) return
        const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid)
        if (d < bestDist) {
          bestDist = d
          best = i
        }
      })
      setActive(best)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    track.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const goTo = useCallback((i) => {
    const track = trackRef.current
    const card = cardRefs.current[i]
    if (!track || !card) return
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" })
  }, [])

  // Arriving with ?project=…: bring that card to the centre straight away.
  const initialOpen = useRef(open)
  useEffect(() => {
    const i = initialOpen.current
    const track = trackRef.current
    const card = cardRefs.current[i]
    if (i === null || !track || !card) return
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: "auto" })
  }, [])

  // Open the dialog once its contents have rendered; lock page scroll while it is open.
  useEffect(() => {
    if (open === null) return
    const root = document.documentElement
    root.style.setProperty("overflow", "hidden")
    if (!dialogRef.current?.open) dialogRef.current?.showModal()
    return () => root.style.removeProperty("overflow")
  }, [open])

  const onCardClick = (i) => (i === active ? setOpen(i) : goTo(i))

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      goTo(Math.min(projects.length - 1, active + 1))
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      goTo(Math.max(0, active - 1))
    }
  }

  const arrow =
    "sticker sticker-hover grid size-12 cursor-pointer place-items-center rounded-full bg-paper text-xl font-bold text-burgundy disabled:cursor-default disabled:opacity-35 disabled:shadow-none disabled:hover:translate-0"

  return (
    <section aria-labelledby="projects-title" className="relative bg-sky pt-22 pb-20 sm:pt-24">
      <header className="mb-6 flex flex-col items-center px-5 text-center">
        <p className="enter m-0 text-[0.8rem] font-bold tracking-[0.2em] text-burgundy/70 uppercase" style={{ "--d": "0ms" }}>
          Projects
        </p>
        <h1
          id="projects-title"
          className="enter font-soft mt-2 mb-0 inline-flex items-start gap-2 text-[clamp(2.1rem,6vw,3.1rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-burgundy"
          style={{ "--d": "80ms" }}
        >
          Things I’ve built
          <SparkleSticker className="mt-1 size-6" color="text-butter" />
        </h1>
        <p className="enter mt-2.5 mb-0 max-w-[34rem] text-[1rem] leading-relaxed text-ink" style={{ "--d": "140ms" }}>
          Six projects, from Generative AI agents to real-time apps. Open the centre card for the full story.
        </p>
      </header>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        className="enter relative flex flex-col"
        style={{ "--d": "200ms" }}
      >
        <div
          ref={trackRef}
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="carousel-track flex snap-x snap-mandatory gap-4 overflow-x-auto pt-4 pb-5 outline-none focus-visible:outline-offset-[-6px] sm:gap-6"
        >
          {projects.map((p, i) => (
            <article
              key={p.slug}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${projects.length}: ${p.name}`}
              data-active={i === active}
              className="carousel-card shrink-0 snap-center"
            >
              <button
                type="button"
                onClick={() => onCardClick(i)}
                tabIndex={i === active ? 0 : -1}
                aria-label={i === active ? `Open details for ${p.name}` : `Show ${p.name}`}
                className="sticker group block w-full cursor-pointer overflow-hidden rounded-3xl bg-paper p-0 text-left hover:shadow-[var(--shadow-sticker-lg)] focus-visible:outline-offset-4"
              >
                <div className="overflow-hidden border-b-2 border-burgundy">
                  <ProjectPreview
                    project={p}
                    index={i}
                    eager={i < 2}
                    aspect="aspect-video"
                    className="transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col gap-2 p-5 sm:p-6">
                  <p className="m-0 flex flex-wrap items-center gap-2 text-[0.75rem] font-bold tracking-[0.16em] text-muted uppercase">
                    <span>{pad(i + 1)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{p.category}</span>
                    {p.team && <span className="rounded-full bg-butter px-2 py-0.5 tracking-[0.1em] text-burgundy">Team project</span>}
                  </p>
                  <h2 className="font-soft m-0 text-[clamp(1.5rem,3vw,2rem)] leading-tight font-semibold text-burgundy">{p.name}</h2>
                  <p className="m-0 line-clamp-2 text-[0.98rem] leading-relaxed text-ink">{p.desc}</p>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                    <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                      {p.tech.slice(0, 3).map((t) => (
                        <li key={t} className="rounded-full bg-sky/50 px-2.5 py-0.5 text-[0.78rem] font-semibold text-burgundy">
                          {t}
                        </li>
                      ))}
                      {p.tech.length > 3 && (
                        <li className="rounded-full px-1.5 py-0.5 text-[0.78rem] font-semibold text-muted">+{p.tech.length - 3}</li>
                      )}
                    </ul>
                    <span className="text-[0.9rem] font-semibold text-burgundy transition-transform duration-200 group-hover:translate-x-1">
                      View details <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* desktop side arrows */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-between px-6 lg:flex">
          <button type="button" className={`${arrow} pointer-events-auto`} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous project">
            ←
          </button>
          <button
            type="button"
            className={`${arrow} pointer-events-auto`}
            onClick={() => goTo(active + 1)}
            disabled={active === projects.length - 1}
            aria-label="Next project"
          >
            →
          </button>
        </div>

        {/* dots + counter (+ arrows on smaller screens) */}
        <div className="mt-6 flex items-center justify-center gap-4 px-5 lg:-order-1 lg:mt-0 lg:mb-1">
          <button type="button" className={`${arrow} lg:hidden`} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous project">
            ←
          </button>
          <div className="flex items-center gap-2">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ${p.name}`}
                aria-current={i === active ? "true" : undefined}
                className={`h-2.5 cursor-pointer rounded-full border-2 border-burgundy p-0 transition-all duration-300 ${
                  i === active ? "w-7 bg-burgundy" : "w-2.5 bg-paper hover:bg-butter"
                }`}
              />
            ))}
          </div>
          <span className="min-w-[3.5rem] text-center text-sm font-bold tracking-[0.1em] text-burgundy tabular-nums" aria-live="polite">
            {pad(active + 1)} / {pad(projects.length)}
          </span>
          <button
            type="button"
            className={`${arrow} lg:hidden`}
            onClick={() => goTo(active + 1)}
            disabled={active === projects.length - 1}
            aria-label="Next project"
          >
            →
          </button>
        </div>
      </div>

      <ProjectDialog
        ref={dialogRef}
        project={open === null ? null : projects[open]}
        index={open ?? 0}
        onClose={() => {
          if (open !== null) setOpen(null)
        }}
      />

      <PixelEdge />
    </section>
  )
}
