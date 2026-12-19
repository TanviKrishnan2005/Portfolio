import { Link } from "react-router"
import usePageMeta from "../lib/usePageMeta"
import PixelEdge from "../components/ui/PixelEdge"
import PixelSparkle from "../components/ui/PixelSparkle"
import SparkleSticker from "../components/ui/SparkleSticker"
import { achievements } from "../data/education"
import { projectWins, stats } from "../data/milestones"
import { projects } from "../data/projects"

const TILTS = ["-rotate-2", "rotate-1", "-rotate-1"]
const TONES = ["bg-sky", "bg-paper", "bg-sky"]

export default function SmallWinsPage() {
  usePageMeta({
    title: "Small Wins",
    description: "Milestones from Tanvi Lekshmi RM’s journey: problems solved, projects shipped and things figured out along the way.",
    path: "/small-wins",
  })

  return (
    <>
      <section className="relative bg-butter px-5 pt-24 pb-16 text-center sm:pt-28">
        <p className="enter m-0 text-[0.8rem] font-bold tracking-[0.2em] text-muted uppercase" style={{ "--d": "0ms" }}>
          Small wins
        </p>
        <h1
          className="enter font-soft mt-2 mb-0 inline-flex items-start gap-2 text-[clamp(2.1rem,6vw,3.1rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-burgundy"
          style={{ "--d": "80ms" }}
        >
          Little milestones
          <SparkleSticker className="mt-1 size-6" />
        </h1>
        <p className="enter mx-auto mt-3 mb-0 max-w-[30rem] text-[1rem] leading-relaxed text-ink" style={{ "--d": "140ms" }}>
          Not trophies — just the moments that made me better at this. Problems solved, things shipped and lessons
          learned.
        </p>

        {/* the numbers, as tilted stickers */}
        <ul className="enter mx-auto mt-9 mb-0 grid max-w-[38rem] list-none grid-cols-3 gap-3 p-0 sm:gap-5" style={{ "--d": "220ms" }}>
          {stats.map((s, i) => (
            <li
              key={s.label}
              className={`sticker rounded-2xl px-2.5 py-3.5 transition-transform sm:rounded-3xl sm:px-5 sm:py-4 duration-300 ease-out-soft hover:rotate-0 ${TILTS[i]} ${TONES[i]}`}
            >
              <span className="font-soft block text-[clamp(1.7rem,7vw,2.6rem)] leading-none font-semibold text-burgundy">{s.value}</span>
              <span className="mt-1.5 block text-[0.75rem] leading-snug font-semibold text-burgundy/80 sm:text-[0.85rem]">{s.label}</span>
            </li>
          ))}
        </ul>
        <PixelEdge />
      </section>

      <section className="bg-paper px-5 pt-14 pb-16">
        <div className="mx-auto max-w-[46rem]">
          {/* the three achievements, word for word */}
          <h2 className="reveal font-soft m-0 flex items-center gap-2.5 text-[1.6rem] font-semibold text-burgundy">
            <SparkleSticker className="size-5" /> Achievements
          </h2>
          <ol className="m-0 mt-5 grid list-none gap-3 p-0">
            {achievements.map((a, i) => (
              <li
                key={a}
                className="reveal flex items-center gap-4 rounded-2xl border-2 border-burgundy/15 bg-paper px-4 py-3.5"
                style={{ "--d": `${i * 70}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="font-soft grid size-10 shrink-0 place-items-center rounded-full border-2 border-burgundy bg-butter text-[1.05rem] font-semibold text-burgundy shadow-sticker"
                >
                  {i + 1}
                </span>
                <p className="m-0 text-[1rem] leading-relaxed text-ink">{a}</p>
              </li>
            ))}
          </ol>

          {/* one thing figured out in each project */}
          <h2 className="reveal font-soft mt-14 mb-0 flex items-center gap-2.5 text-[1.6rem] font-semibold text-burgundy">
            <SparkleSticker className="size-5" color="text-butter" /> Figured out along the way
          </h2>
          <ul className="m-0 mt-5 grid list-none gap-x-8 p-0 md:grid-cols-2">
            {projectWins.map((w, i) => {
              const project = projects.find((p) => p.slug === w.slug)
              return (
                <li
                  key={w.slug}
                  className="reveal flex gap-3 border-t-2 border-dashed border-burgundy/15 py-4"
                  style={{ "--d": `${(i % 2) * 60}ms` }}
                >
                  <PixelSparkle className="mt-1 size-3.5 shrink-0 text-burgundy" />
                  <div>
                    <Link
                      to={`/projects?project=${w.slug}`}
                      className="font-bold text-burgundy no-underline underline-offset-4 hover:underline"
                    >
                      {project.name}
                    </Link>
                    {project.team && (
                      <span className="ml-2 rounded-full bg-butter px-2 py-0.5 text-[0.72rem] font-bold tracking-[0.06em] text-burgundy uppercase">
                        Team
                      </span>
                    )}
                    <p className="mt-1 mb-0 text-[0.95rem] leading-relaxed text-ink">{w.win}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
