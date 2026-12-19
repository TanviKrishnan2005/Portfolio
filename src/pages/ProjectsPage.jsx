import Projects from "../components/projects/Projects"
import usePageMeta from "../lib/usePageMeta"

export default function ProjectsPage() {
  usePageMeta({
    title: "Projects",
    description:
      "All six projects by Tanvi Lekshmi RM: Generative AI agents, document Q&A, churn prediction, demand forecasting, real-time and full-stack apps.",
    path: "/projects",
  })

  return <Projects />
}
