import { useEffect } from "react"

/**
 * Fades `.reveal` elements up the first time they scroll into view.
 * Elements can stagger with an inline `--d` delay. A MutationObserver picks up
 * elements that render later (e.g. a page whose code is still loading), so
 * nothing can stay hidden.
 */
export default function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add("is-visible")
          io.unobserve(e.target)
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    )
    const watch = (root) => {
      if (root.nodeType !== 1) return
      if (root.matches(".reveal:not(.is-visible)")) io.observe(root)
      root.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => io.observe(el))
    }
    watch(document.body)
    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach(watch)
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])
}
