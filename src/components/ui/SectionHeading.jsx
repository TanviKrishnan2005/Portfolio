import SparkleSticker from "./SparkleSticker"

/** Section title: a small kicker, then a Fraunces heading with a sticker sparkle. */
export default function SectionHeading({ id, kicker, children, align = "center", sparkle = "text-sky" }) {
  return (
    <div className={`reveal mb-10 flex flex-col gap-2 sm:mb-12 ${align === "center" ? "items-center text-center" : "items-start"}`}>
      {kicker && <p className="m-0 text-[0.8rem] font-bold tracking-[0.2em] text-muted uppercase">{kicker}</p>}
      <h2 id={id} className="font-soft m-0 flex items-center gap-3 text-[clamp(2rem,5vw,3rem)] leading-tight font-semibold text-burgundy">
        {children}
        <SparkleSticker className="size-6 -translate-y-2" color={sparkle} />
      </h2>
    </div>
  )
}
