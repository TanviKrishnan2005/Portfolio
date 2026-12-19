import { Suspense, useEffect } from "react"
import { Outlet, useLocation } from "react-router"
import IntroSplash from "../intro/IntroSplash"
import Navbar from "./Navbar"
import BottomDock from "./BottomDock"
import Footer from "./Footer"
import useReveal from "../../lib/useReveal"

/**
 * Shell shared by every page: intro (first visit only), top navigation,
 * the page itself, footer, and the floating bottom dock.
 */
export default function Layout() {
  const { pathname } = useLocation()
  useReveal()

  // every route starts at the top, without the smooth-scroll animation
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [pathname])

  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-2 z-[60] -translate-y-[200%] rounded-full bg-burgundy px-4 py-2 font-semibold text-butter no-underline focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <IntroSplash />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* keyed by route so each page fades in when you navigate to it */}
        <div key={pathname} className="page-in">
          {/* while a page's code arrives (rare: they're prefetched), hold its space */}
          <Suspense fallback={<div className="min-h-svh" />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      <Footer />
      <BottomDock />
    </>
  )
}
