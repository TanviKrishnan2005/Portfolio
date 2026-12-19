import { useEffect } from "react"
import { site } from "../data/site"

const DEFAULT_TITLE = "Tanvi Lekshmi RM — AI/ML & Generative AI developer"

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/**
 * Gives each route its own title, description and canonical URL
 * (also mirrored into the Open Graph tags).
 */
export default function usePageMeta({ title, description, path = "/" }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${site.name}` : DEFAULT_TITLE
    const url = new URL(path, site.url).href
    document.title = fullTitle
    setMeta('meta[name="description"]', "content", description)
    setMeta('meta[property="og:title"]', "content", fullTitle)
    setMeta('meta[name="twitter:title"]', "content", fullTitle)
    setMeta('meta[property="og:description"]', "content", description)
    setMeta('meta[property="og:url"]', "content", url)
    setMeta('link[rel="canonical"]', "href", url)
  }, [title, description, path])
}
