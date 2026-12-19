import { Link } from "react-router"
import usePageMeta from "../lib/usePageMeta"
import Avatar from "../components/ui/Avatar"
import PixelEdge from "../components/ui/PixelEdge"
import PixelSparkle from "../components/ui/PixelSparkle"
import SparkleSticker from "../components/ui/SparkleSticker"
import { education } from "../data/education"
import { site } from "../data/site"

const school = education[0]

const facts = [
  site.location,
  `${school.school} · ’27`,
  `CGPA ${school.cgpa}`,
  "200+ DSA problems",
  "Open to internships",
]

// Every statement below is backed by the résumé, the original site or the
// project repositories. HybridDemand AI is described as a team project only.
const chapters = [
  {
    title: "Studying",
    body: `${school.degree} at ${school.school} (${school.years}), CGPA ${school.cgpa}. Grounded in DSA, DBMS, operating systems, networks and OOP, with 200+ DSA problems solved.`,
  },
  {
    title: "Into AI/ML",
    body: "I started with prediction: RetainAI forecasts customer churn with XGBoost and explains each prediction with SHAP, and HybridDemand AI is a team project on demand forecasting.",
  },
  {
    title: "Building software",
    body: "I like taking an idea all the way to a live link — real-time apps like CodeCollab, and ELYSIAN with REST APIs and Stripe payments.",
  },
  {
    title: "Agents, LLMs & RAG",
    body: "Now mostly Generative AI: DocuSense for document Q&A, and SupportCopilot, a LangGraph agent that combines hybrid RAG with tools.",
  },
  {
    title: "How I learn",
    body: "By building. When something catches my interest, I’d rather make a small working version of it than only read about it.",
  },
  {
    title: "What’s next",
    body: "Tool-using agents, retrieval you can trust and models that explain themselves. Open to AI/ML and Generative AI internships.",
  },
]

export default function AboutPage() {
  usePageMeta({
    title: "About",
    description:
      "About Tanvi Lekshmi RM: a Computer Science student at Bennett University building AI/ML, Generative AI and full-stack projects.",
    path: "/about",
  })

  return (
    <>
      {/* Intro */}
      <section className="relative bg-butter px-5 pt-24 pb-14 sm:pt-28">
        <div className="mx-auto flex max-w-[50rem] flex-col items-center gap-7 text-center md:flex-row md:items-center md:gap-10 md:text-left">
          <div className="enter relative" style={{ "--d": "0ms" }}>
            <Avatar className="size-36 sm:size-44" sizes="176px" eager />
            <span aria-hidden="true" className="sparkle absolute -top-3 -left-4 text-burgundy" style={{ "--delay": "0.6s" }}>
              <PixelSparkle className="size-5" />
            </span>
            <span aria-hidden="true" className="sparkle absolute -right-5 bottom-6" style={{ "--delay": "2s" }}>
              <SparkleSticker className="block size-6" />
            </span>
          </div>

          <div>
            <p className="enter m-0 text-[0.8rem] font-bold tracking-[0.2em] text-muted uppercase" style={{ "--d": "80ms" }}>
              About me
            </p>
            <h1
              className="enter font-soft mt-2 mb-0 text-[clamp(2.1rem,6vw,3.1rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-burgundy"
              style={{ "--d": "140ms" }}
            >
              Hi, I’m Tanvi
            </h1>
            <p className="enter mt-3 mb-0 max-w-[32rem] text-[1.02rem] leading-relaxed text-ink" style={{ "--d": "220ms" }}>
              I’m a Computer Science student who likes building things that think a little. Most of my time goes into
              AI/ML and Generative AI projects — and into the software that lets people actually use them.
            </p>
            <ul
              className="enter mt-5 mb-0 flex list-none flex-wrap justify-center gap-2 p-0 md:justify-start"
              style={{ "--d": "300ms" }}
            >
              {facts.map((f, i) => (
                <li
                  key={f}
                  className={`rounded-full border-2 border-burgundy px-3 py-0.5 text-[0.85rem] font-semibold text-burgundy ${
                    i % 2 === 0 ? "bg-sky" : "bg-paper"
                  }`}
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <PixelEdge />
      </section>

      {/* The story, in short */}
      <section aria-label="My story" className="bg-paper px-5 pt-12 pb-16 sm:pt-14">
        <ol className="mx-auto m-0 grid max-w-[52rem] list-none gap-x-10 p-0 md:grid-cols-2">
          {chapters.map((c, i) => (
            <li
              key={c.title}
              className="reveal flex gap-3.5 border-t-2 border-dashed border-burgundy/15 py-5"
              style={{ "--d": `${(i % 2) * 60}ms` }}
            >
              <span
                aria-hidden="true"
                className={`font-soft grid size-8 shrink-0 place-items-center rounded-full border-2 border-burgundy text-[0.85rem] font-semibold text-burgundy ${
                  i % 2 === 0 ? "bg-sky" : "bg-butter"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-soft m-0 text-[1.2rem] leading-tight font-semibold text-burgundy">{c.title}</h2>
                <p className="mt-1.5 mb-0 text-[0.96rem] leading-relaxed text-ink">{c.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="reveal mx-auto mt-8 flex max-w-[42rem] flex-wrap justify-center gap-3">
          <Link
            to="/projects"
            className="sticker sticker-hover inline-flex items-center gap-1.5 rounded-full bg-burgundy px-5 py-2.5 font-semibold text-butter no-underline"
          >
            See what I’ve built <span aria-hidden="true">→</span>
          </Link>
          <Link
            to="/contact"
            className="sticker sticker-hover inline-flex items-center gap-1.5 rounded-full bg-sky px-5 py-2.5 font-semibold text-burgundy no-underline"
          >
            Say hello <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}
