import { Link, NavLink } from "react-router"
import PixelSparkle from "../ui/PixelSparkle"

const linkClass = ({ isActive }) =>
  `rounded-full px-2.5 py-1.5 text-[0.9rem] font-semibold text-burgundy no-underline transition-colors duration-150 hover:bg-sky/60 focus-visible:bg-sky/60 sm:px-3.5 sm:text-[0.95rem] ${
    isActive ? "bg-sky hover:bg-sky" : ""
  }`

/**
 * Top navigation for the personal pages: Home | About | ✦ | Resume | Contact.
 * Narrow enough for a 360px phone, so it is the same on every screen size.
 * The current page gets a baby-blue pill.
 */
export default function Navbar() {
  return (
    <header className="enter fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5" style={{ "--d": "650ms" }}>
      <nav aria-label="Main" className="sticker flex items-center gap-0.5 rounded-full bg-paper px-1.5 py-1 sm:gap-1 sm:px-2">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        <Link
          to="/"
          aria-label="Tanvi Lekshmi RM, home"
          className="mx-1 grid size-9 place-items-center rounded-full bg-burgundy text-sky transition-transform duration-500 ease-out-soft hover:rotate-180 focus-visible:rotate-180"
        >
          <PixelSparkle className="size-4.5" />
        </Link>
        <NavLink to="/resume" className={linkClass}>
          Resume
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          Contact
        </NavLink>
      </nav>
    </header>
  )
}
