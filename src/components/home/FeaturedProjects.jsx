import { Link } from "react-router"
import SectionHeading from "../ui/SectionHeading"
import PixelEdge from "../ui/PixelEdge"
import ProjectPreview from "../projects/ProjectPreview"
import { projects } from "../../data/projects"

const FEATURED = ["supportcopilot", "retainai"]
const MAX_TAGS = 4

/**
 * Homepage: two highlighted projects as tilted "stickers" that straighten
 * on hover. Everything else lives on /projects.
 */
export default function FeaturedProjects() {
  const featured = FEATURED.map((slug) => {
    const index = projects.findIndex((p) => p.slug === slug)
    return { project: projects[index], index }
  })

  return (
    <section aria-labelledby="featured-title" className="relative bg-sky px-5 pt-20 pb-24 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-[54rem]">
        <SectionHeading id="featured-title" kicker="Project highlights" sparkle="text-butter">
          Things I’ve built
        </SectionHeading>

        <ul className="m-0 grid list-none gap-8 p-0 md:grid-cols-2 md:gap-7">
          {featured.map(({ project, index }, i) => {
            const extra = project.tech.length - MAX_TAGS
            return (
              <li
                key={project.slug}
                className="reveal"
                style={{ "--d": `${i * 120}ms` }}
              >
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-burgundy bg-paper shadow-sticker-lg transition-transform duration-300 ease-out-soft hover:-translate-y-1 md:hover:rotate-0 ${
                    i === 0 ? "md:-rotate-1" : "md:rotate-1"
                  }`}
                >
                  <div className="overflow-hidden border-b-2 border-burgundy">
                    <ProjectPreview
                      project={project}
                      index={index}
                      className="transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="m-0 text-[0.75rem] font-bold tracking-[0.18em] text-muted uppercase">
                      {String(index + 1).padStart(2, "0")} · {project.category}
                    </p>
                    <h3 className="font-soft mt-1.5 mb-0 text-[1.75rem] leading-tight font-semibold text-burgundy">
                      {project.name}
                    </h3>
                    <p className="mt-2 mb-0 text-[0.98rem] leading-relaxed text-ink">{project.desc}</p>
                    <ul className="mt-4 mb-0 flex list-none flex-wrap gap-1.5 p-0" aria-label="Technologies">
                      {project.tech.slice(0, MAX_TAGS).map((t) => (
                        <li key={t} className="rounded-full bg-sky/50 px-2.5 py-0.5 text-[0.8rem] font-semibold text-burgundy">
                          {t}
                        </li>
                      ))}
                      {extra > 0 && (
                        <li className="px-1 py-0.5 text-[0.8rem] font-semibold text-muted">
                          +{extra}
                          <span className="sr-only"> more</span>
                        </li>
                      )}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                      <Link
                        to={`/projects?project=${project.slug}`}
                        className="sticker sticker-hover inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-[0.92rem] font-semibold text-butter no-underline"
                      >
                        Explore project <span aria-hidden="true">→</span>
                      </Link>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener"
                          className="text-[0.92rem] font-semibold text-burgundy underline-offset-4 hover:underline"
                        >
                          Live demo ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        <div className="reveal mt-12 flex justify-center">
          <Link
            to="/projects"
            className="sticker sticker-hover inline-flex items-center gap-1.5 rounded-full bg-butter px-5 py-2.5 font-semibold text-burgundy no-underline"
          >
            Explore all projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <PixelEdge />
    </section>
  )
}
