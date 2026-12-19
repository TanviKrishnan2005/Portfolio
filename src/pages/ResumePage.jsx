import usePageMeta from "../lib/usePageMeta"
import PixelSparkle from "../components/ui/PixelSparkle"
import SparkleSticker from "../components/ui/SparkleSticker"
import { site } from "../data/site"

const button =
  "sticker sticker-hover inline-flex items-center gap-1.5 rounded-full px-4.5 py-2.5 text-[0.95rem] font-semibold no-underline"

// Most desktop browsers and iOS Safari preview PDFs inline; Android Chrome
// doesn't, and reports it here, so those visitors get the fallback card.
const canPreview = typeof navigator === "undefined" || navigator.pdfViewerEnabled !== false

function Actions({ className = "" }) {
  return (
    <div className={`flex flex-wrap justify-center gap-3 ${className}`}>
      <a href={site.resume} download className={`${button} bg-burgundy text-butter`}>
        Download résumé <span aria-hidden="true">↓</span>
      </a>
      <a href={site.resume} target="_blank" rel="noopener" className={`${button} bg-paper text-burgundy`}>
        Open in a new tab <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}

function Fallback() {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <span className="grid size-16 place-items-center rounded-2xl border-2 border-burgundy bg-butter shadow-sticker">
        <PixelSparkle className="size-7 text-burgundy" />
      </span>
      <p className="font-soft mt-5 mb-0 text-[1.4rem] font-semibold text-burgundy">My résumé is a PDF</p>
      <p className="mt-2 mb-0 max-w-[22rem] text-[0.98rem] leading-relaxed text-muted">
        Your browser can’t preview it here, but you can open it or download it.
      </p>
      <Actions className="mt-6" />
    </div>
  )
}

export default function ResumePage() {
  usePageMeta({
    title: "Resume",
    description: "View or download the résumé of Tanvi Lekshmi RM, Computer Science student and AI/ML developer.",
    path: "/resume",
  })

  return (
    <section className="bg-sky px-4 pt-28 pb-20 sm:px-5 sm:pt-32">
      <div className="mx-auto max-w-[56rem]">
        <header className="flex flex-col items-center text-center">
          <p className="enter m-0 text-[0.8rem] font-bold tracking-[0.2em] text-burgundy/70 uppercase" style={{ "--d": "0ms" }}>
            Resume
          </p>
          <h1
            className="enter font-soft mt-2 mb-0 inline-flex items-start gap-2 text-[clamp(2.3rem,7vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-burgundy"
            style={{ "--d": "80ms" }}
          >
            My résumé
            <SparkleSticker className="mt-1 size-7" color="text-butter" />
          </h1>
          <p className="enter mt-3 mb-0 max-w-[30rem] text-[1.05rem] text-ink" style={{ "--d": "140ms" }}>
            Education, projects and skills, all in one document.
          </p>
          <div className="enter" style={{ "--d": "200ms" }}>
            <Actions className="mt-6" />
          </div>
        </header>

        <div
          className="enter mt-10 overflow-hidden rounded-3xl border-2 border-burgundy bg-paper shadow-sticker-lg"
          style={{ "--d": "260ms" }}
        >
          {/* a little window bar, so the document reads as an object on the page */}
          <div className="flex items-center gap-2 border-b-2 border-burgundy bg-butter px-4 py-2.5">
            <span aria-hidden="true" className="size-3 rounded-full border-2 border-burgundy bg-paper" />
            <span aria-hidden="true" className="size-3 rounded-full border-2 border-burgundy bg-sky" />
            <span aria-hidden="true" className="size-3 rounded-full border-2 border-burgundy bg-burgundy" />
            <span className="ml-2 truncate text-[0.85rem] font-semibold text-burgundy">Tanvi-Lekshmi-RM-Resume.pdf</span>
          </div>
          {canPreview ? (
            <object
              data={`${site.resume}#view=FitH&navpanes=0`}
              type="application/pdf"
              aria-label="Résumé of Tanvi Lekshmi RM (PDF)"
              className="block h-[min(82vh,68rem)] w-full bg-paper"
            >
              <Fallback />
            </object>
          ) : (
            <Fallback />
          )}
        </div>
      </div>
    </section>
  )
}
