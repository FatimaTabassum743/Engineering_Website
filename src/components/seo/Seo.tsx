import { useEffect } from "react"
import { PUBLIC_SITE_URL } from "../../content/site"

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

export function Seo({ title, description, path }: { title: string; description: string; path: string }) {
  useEffect(() => {
    document.title = title
    upsertMeta("name", "description", description)
    upsertMeta("property", "og:title", title)
    upsertMeta("property", "og:description", description)
    upsertMeta("property", "og:type", "website")
    upsertMeta("property", "og:image", "/images/glass-tower.jpg")
    const canonical = document.head.querySelector('link[rel="canonical"]')
    if (PUBLIC_SITE_URL) {
      const url = `${PUBLIC_SITE_URL}${path}`
      upsertMeta("property", "og:url", url)
      let link = canonical
      if (!link) {
        link = document.createElement("link")
        link.setAttribute("rel", "canonical")
        document.head.appendChild(link)
      }
      link.setAttribute("href", url)
    } else if (canonical) {
      canonical.remove()
    }
  }, [title, description, path])

  return null
}
