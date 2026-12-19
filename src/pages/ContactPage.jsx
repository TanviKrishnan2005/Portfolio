import { useEffect, useRef, useState } from "react"
import usePageMeta from "../lib/usePageMeta"
import PixelSparkle from "../components/ui/PixelSparkle"
import SparkleSticker from "../components/ui/SparkleSticker"
import { GitHubIcon, LinkedInIcon, MailIcon } from "../components/ui/SocialIcons"
import { site } from "../data/site"

// Arc for the curved heading, in a 400 × 340 box: centred on the avatar.
const CX = 200
const CY = 205
const R = 152

const socials = [
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon, external: true },
  { label: "Email", href: `mailto:${site.email}`, Icon: MailIcon },
  { label: "GitHub", href: site.github, Icon: GitHubIcon, external: true },
]

const SPARKLES = [
  { left: "6%", top: "58%", sky: true, size: "size-6", delay: "0.4s" },
  { left: "88%", top: "54%", size: "size-5", delay: "1.6s" },
  { left: "14%", top: "88%", size: "size-3", delay: "2.8s" },
  { left: "82%", top: "86%", sky: true, size: "size-4", delay: "3.6s" },
]

export default function ContactPage() {
  usePageMeta({
    title: "Contact",
    description: "Get in touch with Tanvi Lekshmi RM about collaborations, ideas or AI/ML internship opportunities.",
    path: "/contact",
  })

  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section className="flex min-h-svh flex-col items-center bg-butter px-5 pt-24 pb-20 text-center sm:pt-28">
      {/* curved heading over the avatar */}
      <div className="enter relative w-[min(25rem,92vw)]" style={{ "--d": "0ms" }}>
        <svg viewBox="0 0 400 340" aria-hidden="true" className="block w-full overflow-visible">
          <defs>
            <path id="contact-arc" d={`M${CX - R},${CY} A${R},${R} 0 0 1 ${CX + R},${CY}`} />
          </defs>
          <text className="font-soft fill-burgundy text-[46px] font-semibold tracking-[0.01em]">
            <textPath href="#contact-arc" startOffset="50%" textAnchor="middle">
              Wanna contact?
            </textPath>
          </text>
        </svg>

        {/* the avatar, centred on the arc */}
        <div
          className="absolute"
          style={{ left: `${((CX - 112) / 400) * 100}%`, top: `${((CY - 112) / 340) * 100}%`, width: "56%", aspectRatio: "1" }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-[5%] translate-y-[5%] rounded-full border-2 border-burgundy bg-sky"
          />
          <img
            src="/images/tanvi-avatar-512.webp"
            srcSet="/images/tanvi-avatar-256.webp 256w, /images/tanvi-avatar-512.webp 512w, /images/tanvi-avatar-1024.webp 1024w"
            sizes="224px"
            width="512"
            height="512"
            alt="Illustrated portrait of Tanvi Lekshmi RM: dark wavy hair, glasses and a small hoop earring, on a burgundy circle"
            fetchPriority="high"
            className="relative size-full rounded-full"
          />
        </div>

        {SPARKLES.map((s) => (
          <span
            key={s.left + s.top}
            aria-hidden="true"
            className="sparkle absolute text-burgundy"
            style={{ left: s.left, top: s.top, "--delay": s.delay }}
          >
            {s.sky ? <SparkleSticker className={`block ${s.size}`} /> : <PixelSparkle className={s.size} />}
          </span>
        ))}
      </div>

      <p
        className="enter font-soft relative z-10 mt-1 mb-0 -rotate-2 rounded-full border-2 border-burgundy bg-sky px-4 py-1 text-[1.15rem] font-semibold text-burgundy italic shadow-sticker"
        style={{ "--d": "120ms" }}
      >
        say hello ✦
      </p>

      <h1
        className="enter font-soft mt-9 mb-0 text-[clamp(2rem,6vw,3rem)] leading-tight font-semibold tracking-[-0.01em] text-burgundy"
        style={{ "--d": "200ms" }}
      >
        Want to get in touch?
      </h1>
      <p className="enter mt-3 mb-0 max-w-[32rem] text-[1.05rem] leading-relaxed text-ink" style={{ "--d": "260ms" }}>
        If you want to collaborate, discuss an interesting idea, or talk about opportunities, feel free to reach out. I’d
        love to hear from you!
      </p>

      <ul className="enter mt-10 mb-0 flex list-none justify-center gap-6 p-0 sm:gap-10" style={{ "--d": "340ms" }}>
        {socials.map(({ label, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener" } : {})}
              className="group flex flex-col items-center gap-2.5 text-burgundy no-underline"
            >
              <span className="social-circle grid size-[4.5rem] place-items-center rounded-full border-2 border-burgundy bg-paper shadow-sticker transition-[transform,background-color,box-shadow] duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:bg-sky group-hover:shadow-sticker-lg group-focus-visible:-translate-y-1 group-focus-visible:bg-sky sm:size-20">
                <Icon className="size-7 transition-transform duration-300 ease-out-soft group-hover:scale-110 group-hover:-rotate-6 sm:size-8" />
              </span>
              <span className="text-[0.92rem] font-semibold">
                {label}
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="enter mt-9 flex flex-wrap items-center justify-center gap-2 text-[0.95rem]" style={{ "--d": "420ms" }}>
        <span className="text-muted">or write to</span>
        <a href={`mailto:${site.email}`} className="font-semibold text-burgundy underline-offset-4 hover:underline">
          {site.email}
        </a>
        <button
          type="button"
          onClick={copy}
          className="cursor-pointer rounded-full border-2 border-burgundy bg-paper px-3 py-0.5 text-[0.85rem] font-semibold text-burgundy transition-colors hover:bg-sky"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied" : ""}
        </span>
      </div>
    </section>
  )
}
