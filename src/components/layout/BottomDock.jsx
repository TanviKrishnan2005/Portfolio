import { NavLink } from "react-router"
import PixelSparkle from "../ui/PixelSparkle"

const ITEMS = [
  { to: "/projects", label: "Projects" },
  { to: "/small-wins", label: "Small Wins" },
  { to: "/experiments", label: "Experiments" },
]

/**
 * Floating dock for the work pages: Projects · Small Wins · Experiments.
 * Separate from the top bar, which holds the personal pages. The active page
 * becomes a burgundy pill with a sparkle; pages leave room for it with --dock-space.
 */
export default function BottomDock() {
  return (
    <nav
      aria-label="Work"
      className="enter fixed inset-x-0 bottom-[max(0.9rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3"
      style={{ "--d": "800ms" }}
    >
      <ul className="dock m-0 flex list-none items-center gap-1 rounded-full border-2 border-burgundy bg-sky p-1.5 shadow-sticker-lg">
        {ITEMS.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `group flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.9rem] font-bold whitespace-nowrap no-underline transition-[background-color,color,transform] duration-200 ease-out-soft sm:px-5 sm:text-[0.97rem] ${
                  isActive
                    ? "bg-burgundy text-butter"
                    : "text-burgundy hover:-translate-y-0.5 hover:bg-paper focus-visible:bg-paper"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <PixelSparkle
                    className={`size-3 transition-transform duration-500 ease-out-soft group-hover:rotate-90 ${
                      isActive ? "text-sky" : "hidden text-burgundy sm:block"
                    }`}
                  />
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
