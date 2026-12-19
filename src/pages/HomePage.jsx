import Hero from "../components/hero/Hero"
import FeaturedProjects from "../components/home/FeaturedProjects"
import SkillStack from "../components/home/SkillStack"
import Education from "../components/home/Education"
import usePageMeta from "../lib/usePageMeta"

export default function HomePage() {
  usePageMeta({
    description:
      "Tanvi Lekshmi RM: Computer Science student building AI-powered applications, Generative AI tools and full-stack products.",
    path: "/",
  })

  return (
    <>
      <Hero />
      <FeaturedProjects />
      <SkillStack />
      <Education />
    </>
  )
}
