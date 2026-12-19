import { useRef, useState } from "react"
import PixelSparkle from "../ui/PixelSparkle"
import SparkleSticker from "../ui/SparkleSticker"

const RING = "AI/ML ✦ GENERATIVE AI ✦ BUILDER ✦ CREATIVE DEVELOPER ✦ "
const R = 176 // ring radius in the 400×400 viewBox (drawn large so the text size is honest)
const CIRC = 2 * Math.PI * R

// Pixel sparkles around the badge: position (% of badge), size, colour, twinkle
// delay, and how far each drifts outward on hover/tap (--bx/--by).
const SPARKLES = [
  { left: "4%", top: "14%", size: "size-5", color: "text-burgundy", delay: "0s", bx: "-10px", by: "-10px" },
  { left: "86%", top: "6%", size: "size-5", sky: true, delay: "1.4s", bx: "10px", by: "-12px" },
  { left: "99%", top: "70%", size: "size-6", color: "text-burgundy", delay: "2.6s", bx: "14px", by: "4px" },
  { left: "-7%", top: "66%", size: "size-5", sky: true, delay: "3.5s", bx: "-12px", by: "6px" },
  { left: "82%", top: "95%", size: "size-3", color: "text-burgundy", delay: "4.3s", bx: "8px", by: "12px" },
]

/**
 * The avatar, unmodified, inside a slowly rotating text ring with pixel
 * sparkles that twinkle now and then and drift outward on hover or tap.
 */
export default function AvatarBadge() {
  const [burst, setBurst] = useState(false)
  const timer = useRef(0)

  const tap = () => {
    clearTimeout(timer.current)
    setBurst(true)
    timer.current = setTimeout(() => setBurst(false), 700)
  }

  return (
    <div
      className="avatar-badge relative mx-auto size-[14.5rem] select-none sm:size-[17rem] md:size-[19.5rem]"
      data-burst={burst}
      onClick={tap}
    >
      {/* rotating text ring */}
      <svg viewBox="0 0 400 400" aria-hidden="true" className="ring-text absolute inset-0 size-full overflow-visible">
        <defs>
          <path id="ring-path" d={`M200,${200 - R} a${R},${R} 0 1,1 0,${2 * R} a${R},${R} 0 1,1 0,-${2 * R}`} />
        </defs>
        <text className="fill-burgundy font-sans text-[22px] font-bold tracking-[0.08em]">
          <textPath href="#ring-path" textLength={CIRC - 4} lengthAdjust="spacing">
            {RING}
          </textPath>
        </text>
      </svg>

      {/* baby-blue "sticker" disc peeking out behind the avatar */}
      <span
        aria-hidden="true"
        className="absolute inset-[12.5%] size-[75%] translate-x-[5%] translate-y-[5%] rounded-full border-2 border-burgundy bg-sky"
      />

      {/* the avatar */}
      <img
        src="/images/tanvi-avatar-512.webp"
        srcSet="/images/tanvi-avatar-256.webp 256w, /images/tanvi-avatar-512.webp 512w, /images/tanvi-avatar-1024.webp 1024w"
        sizes="(min-width: 768px) 236px, (min-width: 640px) 205px, 175px"
        width="512"
        height="512"
        alt="Illustrated portrait of Tanvi Lekshmi RM: dark wavy hair, glasses and a small hoop earring, on a burgundy circle"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-[12.5%] size-[75%] rounded-full"
      />

      {SPARKLES.map((s) => (
        <span
          key={s.left + s.top}
          aria-hidden="true"
          className={`sparkle absolute ${s.color ?? ""}`}
          style={{ left: s.left, top: s.top, "--delay": s.delay, "--bx": s.bx, "--by": s.by }}
        >
          {s.sky ? <SparkleSticker className={`block ${s.size}`} /> : <PixelSparkle className={s.size} />}
        </span>
      ))}
    </div>
  )
}
