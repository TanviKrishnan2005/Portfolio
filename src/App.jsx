import { lazy, useEffect } from "react"
import { Route, Routes } from "react-router"
import Layout from "./components/layout/Layout"
import HomePage from "./pages/HomePage"

// Home ships with the first load; every other page is its own small chunk,
// fetched quietly in the background once the browser is idle so navigating
// still feels instant.
const pages = {
  about: () => import("./pages/AboutPage"),
  resume: () => import("./pages/ResumePage"),
  contact: () => import("./pages/ContactPage"),
  projects: () => import("./pages/ProjectsPage"),
  smallWins: () => import("./pages/SmallWinsPage"),
  experiments: () => import("./pages/ExperimentsPage"),
  notFound: () => import("./pages/NotFoundPage"),
}
const AboutPage = lazy(pages.about)
const ResumePage = lazy(pages.resume)
const ContactPage = lazy(pages.contact)
const ProjectsPage = lazy(pages.projects)
const SmallWinsPage = lazy(pages.smallWins)
const ExperimentsPage = lazy(pages.experiments)
const NotFoundPage = lazy(pages.notFound)

function usePrefetchPages() {
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1500))
    const cancel = window.cancelIdleCallback ?? clearTimeout
    const id = idle(() => Object.values(pages).forEach((load) => load()))
    return () => cancel(id)
  }, [])
}

export default function App() {
  usePrefetchPages()

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="resume" element={<ResumePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="small-wins" element={<SmallWinsPage />} />
        <Route path="experiments" element={<ExperimentsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
