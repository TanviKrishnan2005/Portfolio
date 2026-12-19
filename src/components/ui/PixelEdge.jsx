/**
 * Stair-step "pixel" edge drawn at the bottom of a section in the colour of
 * the next one, so sections hand over with a step pattern instead of a line.
 * A fixed-size repeating tile keeps the steps square at every width.
 */
export default function PixelEdge({ color = "var(--color-paper)", flip = false }) {
  return (
    <div
      aria-hidden="true"
      className={`pixel-edge pointer-events-none absolute inset-x-0 h-3 ${flip ? "top-0 rotate-180" : "bottom-0"}`}
      style={{ "--edge": color }}
    />
  )
}
