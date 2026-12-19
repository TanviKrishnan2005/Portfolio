import PixelSparkle from "../ui/PixelSparkle"

/**
 * The large preview: a real screenshot of the live project when one exists,
 * otherwise a typographic poster in the brand colours (never a fake UI).
 */
export default function ProjectPreview({ project, index, eager = false, className = "", aspect = "aspect-[16/10]" }) {
  if (project.image) {
    return (
      <img
        src={`/images/projects/${project.slug}-1440.webp`}
        srcSet={`/images/projects/${project.slug}-720.webp 720w, /images/projects/${project.slug}-1440.webp 1440w`}
        sizes="(min-width: 1024px) 620px, (min-width: 640px) 66vw, 80vw"
        width="1440"
        height="900"
        alt={`Screenshot of ${project.name}, live`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`block ${aspect} w-full object-cover object-top ${className}`}
      />
    )
  }

  const tone = index % 2 === 0 ? "bg-butter" : "bg-sky"
  return (
    <div aria-hidden="true" className={`relative grid ${aspect} w-full place-items-center overflow-hidden ${tone} ${className}`}>
      <span className="font-soft absolute -right-4 -bottom-10 text-[11rem] leading-none font-semibold text-burgundy/10">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        <PixelSparkle className="size-7 text-burgundy" />
        <span className="font-soft text-[clamp(1.8rem,4vw,3rem)] leading-none font-semibold text-burgundy">{project.name}</span>
        <span className="text-[0.75rem] font-bold tracking-[0.2em] text-burgundy/70 uppercase">{project.category}</span>
      </div>
    </div>
  )
}
