import PixelSparkle from "./PixelSparkle"

/**
 * A pixel sparkle in "sticker" style: a coloured sparkle (baby blue by default)
 * sitting on a burgundy copy offset down-right, so it reads on any background.
 */
export default function SparkleSticker({ className = "size-5", color = "text-sky", shadow = "text-burgundy" }) {
  return (
    <span aria-hidden="true" className={`relative inline-block shrink-0 ${className}`}>
      <PixelSparkle className={`absolute inset-0 size-full translate-x-[12%] translate-y-[12%] ${shadow}`} />
      <PixelSparkle className={`absolute inset-0 size-full ${color}`} />
    </span>
  )
}
