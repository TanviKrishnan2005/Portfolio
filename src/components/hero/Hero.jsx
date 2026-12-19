import { Link } from "react-router"
import { site } from "../../data/site"
import AvatarBadge from "./AvatarBadge"
import PixelSparkle from "../ui/PixelSparkle"
import PixelEdge from "../ui/PixelEdge"

const button =
  "sticker sticker-hover inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.95rem] font-semibold no-underline"

/**
 * Home: centred avatar, name, roles, a short intro, availability and the
 * four links a recruiter needs. Pieces rise in, staggered, as the intro splits.
 */
export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      className="relative flex min-h-svh flex-col items-center justify-center bg-butter px-5 pt-24 pb-[calc(var(--dock-space)+2.5rem)] text-center sm:pt-32"
    >
      <div className="enter" style={{ "--d": "0ms" }}>
        <AvatarBadge />
      </div>

      <h1
        id="hero-name"
        className="enter font-soft mt-5 mb-0 sm:mt-6 text-[clamp(2.3rem,8vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-balance text-burgundy"
        style={{ "--d": "120ms" }}
      >
        {site.name}
      </h1>

      <p
        className="enter mt-3 mb-0 flex flex-wrap sm:mt-4 items-center justify-center gap-x-3 gap-y-1 text-[1rem] font-semibold text-burgundy sm:text-[1.075rem]"
        style={{ "--d": "220ms" }}
      >
        {site.roles.map((role, i) => (
          // On phones the first role takes its own line and its separator is hidden,
          // so no row ever starts with a sparkle.
          <span key={role} className={`inline-flex items-center gap-3 ${i === 0 ? "basis-full justify-center sm:basis-auto" : ""}`}>
            {i > 0 && <PixelSparkle className={`size-2.5 text-burgundy/60 ${i === 1 ? "hidden sm:block" : ""}`} />}
            {role}
          </span>
        ))}
      </p>

      <p className="enter mx-auto mt-4 mb-0 max-w-[38rem] sm:mt-5 text-[1.075rem] leading-relaxed text-ink sm:text-[1.15rem]" style={{ "--d": "320ms" }}>
        I build AI-powered applications, experiment with intelligent systems and enjoy turning interesting ideas into
        working products.
      </p>

      <p
        className="enter mt-5 mb-0 inline-flex sm:mt-6 max-w-full items-baseline gap-2.5 rounded-2xl border-2 border-burgundy bg-sky px-4 py-1.5 text-left text-[0.88rem] leading-snug font-medium text-burgundy sm:rounded-full sm:text-[0.9rem]"
        style={{ "--d": "420ms" }}
      >
        <span aria-hidden="true" className="pulse-dot size-2 shrink-0 -translate-y-px rounded-full bg-burgundy" />
        <span>
          {site.availability}<span className="hidden whitespace-nowrap sm:inline"> · {site.location}</span>
        </span>
      </p>

      <ul className="enter mt-6 mb-0 flex max-w-[20rem] list-none flex-wrap justify-center gap-3 p-0 sm:mt-7 sm:max-w-none" style={{ "--d": "520ms" }}>
        <li>
          <Link to="/resume" className={`${button} bg-burgundy text-butter`}>
            Resume <span aria-hidden="true">→</span>
          </Link>
        </li>
        <li>
          <a href={site.github} target="_blank" rel="noopener" className={`${button} bg-paper text-burgundy`}>
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={site.linkedin} target="_blank" rel="noopener" className={`${button} bg-paper text-burgundy`}>
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={`mailto:${site.email}`} className={`${button} bg-sky text-burgundy`}>
            Email
          </a>
        </li>
      </ul>


      <PixelEdge color="var(--color-sky)" />
    </section>
  )
}
