import { Link } from "react-router"
import usePageMeta from "../lib/usePageMeta"
import SparkleSticker from "../components/ui/SparkleSticker"

export default function NotFoundPage() {
  usePageMeta({ title: "Page not found", description: "This page doesn't exist.", path: "/" })

  return (
    <section className="flex min-h-[78svh] flex-col items-center justify-center bg-butter px-5 pt-32 pb-16 text-center">
      <SparkleSticker className="size-10" />
      <h1 className="font-soft mt-4 mb-0 text-[clamp(2.25rem,7vw,3.75rem)] font-semibold text-burgundy">Lost the plot?</h1>
      <p className="mt-4 mb-0 text-[1.05rem] text-ink">This page doesn't exist, but plenty of others do.</p>
      <Link
        to="/"
        className="sticker sticker-hover mt-8 rounded-full bg-burgundy px-5 py-2.5 font-semibold text-butter no-underline"
      >
        Take me home →
      </Link>
    </section>
  )
}
