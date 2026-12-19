import { useLocation } from "react-router"
import { site } from "../../data/site"
import PixelSparkle from "../ui/PixelSparkle"

const link = "font-semibold text-burgundy no-underline underline-offset-4 hover:underline"

/** Minimal footer on every page. The bottom padding keeps it clear of the dock. */
export default function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className="bg-paper px-5 pt-10 pb-[calc(var(--dock-space)+1rem)] text-[0.92rem] text-muted">
      <div className="mx-auto flex max-w-[60rem] flex-col items-center gap-4 border-t-2 border-dashed border-burgundy/20 pt-8 sm:flex-row sm:justify-between">
        <p className="m-0 flex items-center gap-2 font-semibold text-burgundy">
          <PixelSparkle className="size-3.5" />
          {site.name}
        </p>
        <ul className="m-0 flex list-none flex-wrap justify-center gap-x-5 gap-y-1 p-0">
          <li>
            <a className={link} href={site.github} target="_blank" rel="noopener">
              GitHub
            </a>
          </li>
          <li>
            <a className={link} href={site.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a className={link} href={`mailto:${site.email}`}>
              Email
            </a>
          </li>
          <li>
            {/* full page load on purpose: the pre-paint script in index.html reads ?intro */}
            <a className={`${link} rounded-full bg-sky px-2.5 py-0.5 hover:no-underline`} href={`${pathname}?intro`}>
              Replay intro ↺
            </a>
          </li>
        </ul>
        <p className="m-0">© {new Date().getFullYear()} · All rights reserved</p>
      </div>
    </footer>
  )
}
