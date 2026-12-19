import { Link } from "react-router"
import usePageMeta from "../lib/usePageMeta"
import PixelSparkle from "../components/ui/PixelSparkle"
import SparkleSticker from "../components/ui/SparkleSticker"
import { experiments } from "../data/experiments"

function ExperimentCard({ experiment, index }) {
  const { title, description, tags = [], status, link } = experiment
  return (
    <li
      className={`reveal sticker flex flex-col rounded-3xl p-5 ${index % 2 === 0 ? "bg-paper" : "bg-butter"}`}
      style={{ "--d": `${(index % 3) * 60}ms` }}
    >
      {status && (
        <span className="self-start rounded-full border-2 border-burgundy bg-sky px-2.5 py-0.5 text-[0.75rem] font-bold text-burgundy">
          {status}
        </span>
      )}
      <h2 className="font-soft mt-3 mb-0 text-[1.35rem] leading-tight font-semibold text-burgundy">{title}</h2>
      <p className="mt-2 mb-0 text-[0.95rem] leading-relaxed text-ink">{description}</p>
      {tags.length > 0 && (
        <ul className="mt-4 mb-0 flex list-none flex-wrap gap-1.5 p-0">
          {tags.map((t) => (
            <li key={t} className="rounded-full bg-sky/50 px-2.5 py-0.5 text-[0.78rem] font-semibold text-burgundy">
              {t}
            </li>
          ))}
        </ul>
      )}
      {link && (
        <a href={link} target="_blank" rel="noopener" className="mt-auto pt-4 text-[0.92rem] font-semibold text-burgundy">
          Take a look ↗
        </a>
      )}
    </li>
  )
}

/** Empty state: honest "coming soon", with ghost slots instead of made-up experiments. */
function EmptyState() {
  return (
    <div className="flex flex-col items-center">
      <ul aria-hidden="true" className="m-0 grid w-full max-w-[44rem] list-none grid-cols-3 gap-3 p-0 sm:gap-4">
        {[0, 1, 2].map((i) => (
          <li
            key={i}
            className={`reveal flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-burgundy/35 sm:aspect-[4/3] sm:rounded-3xl ${
              i === 1 ? "-translate-y-2 bg-butter sm:-translate-y-3" : "bg-paper"
            }`}
            style={{ "--d": `${i * 90}ms` }}
          >
            <span className="sparkle text-burgundy/50" style={{ "--delay": `${i * 1.1}s` }}>
              <PixelSparkle className="size-5 sm:size-6" />
            </span>
            <span className="text-[0.72rem] font-semibold tracking-[0.08em] text-burgundy/60 uppercase sm:text-[0.82rem]">
              Slot {String(i + 1).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ul>
      <p className="reveal mt-8 mb-0 text-[0.95rem] text-muted">Nothing to show here yet. Meanwhile:</p>
      <Link
        to="/projects"
        className="reveal sticker sticker-hover mt-4 inline-flex items-center gap-1.5 rounded-full bg-burgundy px-5 py-2.5 font-semibold text-butter no-underline"
      >
        See my finished projects <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}

export default function ExperimentsPage() {
  usePageMeta({
    title: "Experiments",
    description: "Experiments, prototypes and ideas Tanvi Lekshmi RM is exploring.",
    path: "/experiments",
  })

  return (
    <section className="flex min-h-[85svh] flex-col bg-sky px-5 pt-24 pb-20 sm:pt-28">
      <header className="mb-10 flex flex-col items-center text-center">
        <p className="enter m-0 text-[0.8rem] font-bold tracking-[0.2em] text-burgundy/70 uppercase" style={{ "--d": "0ms" }}>
          Experiments
        </p>
        <h1
          className="enter font-soft mt-2 mb-0 inline-flex items-start gap-2 text-[clamp(2.1rem,6vw,3.1rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-burgundy"
          style={{ "--d": "80ms" }}
        >
          Curiosity in progress
          <SparkleSticker className="mt-1 size-6" color="text-butter" />
        </h1>
        <p className="enter mt-3 mb-0 max-w-[30rem] text-[1rem] leading-relaxed text-ink" style={{ "--d": "140ms" }}>
          A little corner for experiments, prototypes and ideas that I’m exploring. More things coming soon.
        </p>
      </header>

      <div className="mx-auto w-full max-w-[60rem]">
        {experiments.length > 0 ? (
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {experiments.map((e, i) => (
              <ExperimentCard key={e.title} experiment={e} index={i} />
            ))}
          </ul>
        ) : (
          <EmptyState />
        )}
      </div>
    </section>
  )
}
