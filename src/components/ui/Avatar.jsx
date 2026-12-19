/**
 * The avatar on its own (no text ring): the unmodified illustration over a
 * baby-blue disc that peeks out to the lower right, like a sticker.
 */
export default function Avatar({ className = "size-48", sizes = "192px", eager = false }) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-x-[5%] translate-y-[5%] rounded-full border-2 border-burgundy bg-sky"
      />
      <img
        src="/images/tanvi-avatar-512.webp"
        srcSet="/images/tanvi-avatar-256.webp 256w, /images/tanvi-avatar-512.webp 512w, /images/tanvi-avatar-1024.webp 1024w"
        sizes={sizes}
        width="512"
        height="512"
        alt="Illustrated portrait of Tanvi Lekshmi RM: dark wavy hair, glasses and a small hoop earring, on a burgundy circle"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="relative size-full rounded-full"
      />
    </div>
  )
}
