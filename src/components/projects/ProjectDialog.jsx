import { forwardRef } from "react"
import ProjectPreview from "./ProjectPreview"

/**
 * Project details in a native <dialog> (showModal): the page behind becomes
 * inert, Esc closes it, and focus returns to the card that opened it.
 * Shows every field the original site had, including the "Live demo not
 * available" fallback.
 */
const ProjectDialog = forwardRef(function ProjectDialog({ project, index, onClose }, ref) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="project-dialog m-auto max-h-[92dvh] w-[min(58rem,94vw)] max-w-none overflow-visible border-0 bg-transparent p-0"
    >
      {project && (
        // Wide screens: screenshot on the left, details on the right, so the
        // whole thing fits on screen. Phones: a compact stack that scrolls if needed.
        <div className="sticker flex max-h-[92dvh] flex-col overflow-hidden rounded-3xl bg-paper md:flex-row">
          <div className="relative shrink-0 border-b-2 border-burgundy md:w-[47%] md:border-r-2 md:border-b-0">
            <ProjectPreview
              project={project}
              index={index}
              eager
              aspect="aspect-[2/1] md:aspect-auto md:h-full md:min-h-[22rem]"
            />
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="sticker sticker-hover absolute top-2.5 right-2.5 grid size-9 cursor-pointer place-items-center rounded-full bg-paper text-base font-bold text-burgundy md:hidden"
              aria-label="Close project details"
            >
              ✕
            </button>
          </div>

          <div className="relative min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="sticker sticker-hover absolute top-4 right-4 hidden size-9 cursor-pointer place-items-center rounded-full bg-paper text-base font-bold text-burgundy md:grid"
              aria-label="Close project details"
            >
              ✕
            </button>

            <p className="m-0 flex flex-wrap items-center gap-2 pr-10 text-[0.72rem] font-bold tracking-[0.16em] text-muted uppercase">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              {project.team && (
                <span className="rounded-full bg-butter px-2 py-0.5 tracking-[0.1em] text-burgundy">Team project</span>
              )}
            </p>
            <h2
              id="project-dialog-title"
              className="font-soft mt-1.5 mb-0 pr-10 text-[clamp(1.6rem,4vw,2rem)] leading-tight font-semibold text-burgundy"
            >
              {project.name}
            </h2>
            <p className="mt-1.5 mb-0 text-[0.98rem] leading-snug font-medium text-burgundy/85">{project.desc}</p>
            <p className="mt-3 mb-0 text-[0.9rem] leading-relaxed text-ink">{project.details}</p>

            {!project.live && <p className="mt-2 mb-0 text-[0.85rem] text-muted italic">Live demo not available</p>}

            <h3 className="mt-4 mb-2 text-[0.72rem] font-bold tracking-[0.16em] text-muted uppercase">Built with</h3>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full bg-sky/50 px-2.5 py-0.5 text-[0.78rem] font-semibold text-burgundy">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={project.github}
                target="_blank"
                rel="noopener"
                className="sticker sticker-hover inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-[0.92rem] font-semibold text-butter no-underline"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener"
                  className="sticker sticker-hover inline-flex items-center gap-1.5 rounded-full bg-sky px-4 py-2 text-[0.92rem] font-semibold text-burgundy no-underline"
                >
                  Live demo <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
})

export default ProjectDialog
